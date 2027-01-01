import { createClient } from "npm:@supabase/supabase-js@2";

export const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
import {
  DEFAULT_CUSTOM_BASE_PRICE,
  PRODUCTS as DEFAULT_PRODUCTS,
} from "./catalog.mjs";

const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ??
  "";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error("Supabase function environment is incomplete.");
}

export const adminDb = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const authClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

export const ORDER_STATUSES: Record<string, string> = Object.freeze({
  payment_pending: "Awaiting Paystack payment",
  placed: "Order Placed (Pay on Delivery)",
  confirmed: "Payment Confirmed",
  crafting: "Studio Crafting",
  transit: "In Transit / Out for Delivery",
  delivered: "Delivered",
});

export class StoreError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "StoreError";
  }
}

const allowedOrigins = new Set([
  Deno.env.get("STOREFRONT_ORIGIN") ?? "https://darnjoel.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
]);

export function corsHeaders(request: Request): Headers {
  const origin = request.headers.get("origin") ?? "";
  const headers = new Headers({
    "Access-Control-Allow-Headers":
      "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  });
  if (allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}

export function jsonResponse(
  request: Request,
  body: unknown,
  status = 200,
): Response {
  const headers = corsHeaders(request);
  headers.set("Content-Type", "application/json");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(body), { status, headers });
}

export async function requireUser(request: Request) {
  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token || token === SUPABASE_ANON_KEY) {
    throw new StoreError(401, "Sign in to continue.");
  }

  const { data, error } = await authClient.auth.getUser(token);
  if (error || !data.user) {
    throw new StoreError(401, "Your sign-in has expired. Sign in again.");
  }
  return data.user;
}

export interface StoreAdminRecord {
  email: string;
  full_name: string;
  role: "owner" | "admin";
  user_id: string | null;
  is_active: boolean;
}

export async function getStoreAdminByEmail(
  email: string | null | undefined,
): Promise<StoreAdminRecord | null> {
  const normalized = email?.trim().toLowerCase() ?? "";
  if (!normalized) return null;

  const { data, error } = await adminDb
    .from("store_admins")
    .select("email, full_name, role, user_id, is_active")
    .eq("email", normalized)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Could not verify store administrator in database:", error.message);
    throw new StoreError(503, "Administrator verification is temporarily unavailable.");
  }
  return (data as StoreAdminRecord | null) ?? null;
}

export async function requireAdmin(request: Request) {
  const user = await requireUser(request);
  if (!user.email || !user.email_confirmed_at) {
    throw new StoreError(403, "Administrator access is required.");
  }
  const adminRecord = await getStoreAdminByEmail(user.email);
  if (!adminRecord) {
    throw new StoreError(403, "Administrator access is required.");
  }
  return { user, admin: adminRecord };
}

export async function consumeRateLimit(
  request: Request,
  action: string,
  limit: number,
) {
  const forwardedFor =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const clientIp = request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    forwardedFor ||
    "unknown";
  const input = new TextEncoder().encode(`${action}:${clientIp}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  const key = Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
  const { data, error } = await adminDb.rpc("consume_edge_rate_limit", {
    p_bucket_key: key,
    p_limit: limit,
    p_window_seconds: 60,
  });
  if (error) {
    console.error("Could not check the request rate limit:", error.message);
    throw new StoreError(503, "The order service is temporarily unavailable.");
  }
  if (data !== true) {
    throw new StoreError(
      429,
      "Too many requests. Wait a minute and try again.",
    );
  }
}

export function createOrderId(now = new Date()): string {
  const day = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = crypto.getRandomValues(new Uint8Array(12));
  const suffix = Array.from(
    random,
    (byte) => byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
  return `JBJ-${day}-${suffix}`;
}

export function orderRow(order: Record<string, unknown>) {
  return {
    id: order.id,
    created_at: order.createdAt,
    payment_ref: order.paymentRef,
    customer_email: order.customerEmail,
    customer_phone: order.customerPhone,
    payment_method: order.paymentMethod,
    payment_status: order.paymentStatus,
    amount_pesewas: order.amountPesewas ?? null,
    currency: order.currency,
    status_code: order.statusCode,
    order_data: order,
  };
}

export function getOrderData(row: { order_data: Record<string, unknown> }) {
  return row.order_data;
}

export async function saveOrder(order: Record<string, unknown>) {
  const { error } = await adminDb.from("orders").insert(orderRow(order));
  if (error) {
    console.error("Could not save order:", error.message);
    throw new StoreError(
      503,
      "The order could not be saved. Please try again.",
    );
  }
}

export async function setPaymentStatus(
  row: { id: string; order_data: Record<string, unknown> },
  paymentStatus: string,
) {
  const updatedAt = new Date().toISOString();
  const { error } = await adminDb
    .from("orders")
    .update({
      payment_status: paymentStatus,
      updated_at: updatedAt,
      order_data: { ...row.order_data, paymentStatus, updatedAt },
    })
    .eq("id", row.id)
    .neq("payment_status", "paid");
  if (error) {
    console.error("Could not update payment status:", error.message);
    throw new StoreError(503, "The payment status could not be updated.");
  }
}

export async function loadLiveCatalogOverrides(): Promise<{
  products: Record<string, Record<string, unknown>>;
  customBasePrice: number;
}> {
  const mergedProducts: Record<string, Record<string, unknown>> = {
    ...DEFAULT_PRODUCTS,
  };
  let customBasePrice = DEFAULT_CUSTOM_BASE_PRICE;

  const { data, error } = await adminDb
    .from("store_products")
    .select("id, title, price, options, img, in_stock, status");

  if (error) {
    console.warn("Using default catalog (could not query store_products):", error.message);
    return { products: mergedProducts, customBasePrice };
  }

  for (const row of data ?? []) {
    if (!row?.id) continue;
    if (row.id === "custom-base") {
      const parsed = Number(row.price);
      if (Number.isFinite(parsed) && parsed > 0) {
        customBasePrice = parsed;
      }
      continue;
    }

    const fallback = (DEFAULT_PRODUCTS as Record<string, Record<string, unknown>>)[row.id] ?? {};
    const options = Array.isArray(row.options) && row.options.length
      ? row.options
      : (Array.isArray(fallback.options) ? fallback.options : ['16"', '18"']);

    mergedProducts[row.id] = {
      ...fallback,
      title: row.title || fallback.title || "Handcrafted Piece",
      price: Number(row.price) > 0 ? Number(row.price) : Number(fallback.price || 60),
      image: row.img || fallback.image || "images/jerrilyn.jpg",
      options,
      inStock: row.in_stock !== false && row.status !== "unavailable",
    };
  }

  return { products: mergedProducts, customBasePrice };
}

export function createErrorResponse(
  request: Request,
  error: unknown,
): Response {
  if (error instanceof StoreError) {
    return jsonResponse(request, { error: error.message }, error.status);
  }
  console.error("Supabase Edge Function failed:", error);
  return jsonResponse(request, {
    error: "The secure store service is unavailable. Please try again.",
  }, 500);
}
