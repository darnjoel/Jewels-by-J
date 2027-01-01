import { CheckoutError, normalizeCheckoutRequest } from "./catalog.mjs";
import {
  adminDb,
  createOrderId,
  getOrderData,
  loadLiveCatalogOverrides,
  saveOrder,
  setPaymentStatus,
  StoreError,
} from "./backend.ts";

const PAYSTACK_API = "https://api.paystack.co";

function requireSecret(secretKey: string) {
  if (!secretKey.startsWith("sk_")) {
    throw new StoreError(
      503,
      "Secure Paystack payments are not configured yet.",
    );
  }
}

function createReference() {
  const random = crypto.getRandomValues(new Uint8Array(12));
  const suffix = Array.from(
    random,
    (byte) => byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
  return `JBJ-${Date.now()}-${suffix}`;
}

async function paystackRequest(
  path: string,
  secretKey: string,
  body?: unknown,
) {
  const response = await fetch(`${PAYSTACK_API}${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new StoreError(
      502,
      "Paystack did not return a valid response. Please try again.",
    );
  }
  if (!response.ok || result.status !== true || !result.data) {
    throw new StoreError(
      502,
      "Paystack could not process the request. Please try again.",
    );
  }
  return result.data;
}

export async function initializeCheckout(data: unknown, secretKey: string) {
  requireSecret(secretKey);
  const catalogOverrides = await loadLiveCatalogOverrides();
  let checkout;
  try {
    checkout = normalizeCheckoutRequest(data, catalogOverrides);
  } catch (error) {
    if (error instanceof CheckoutError) {
      throw new StoreError(400, error.message);
    }
    throw error;
  }
  const orderId = createOrderId();
  const reference = createReference();
  const now = new Date().toISOString();
  const order = {
    id: orderId,
    date: now.slice(0, 16).replace("T", " "),
    createdAt: now,
    customerName: checkout.customer.name,
    customerPhone: checkout.customer.phone,
    customerEmail: checkout.customer.email,
    address: checkout.customer.address,
    region: checkout.region,
    regionName: checkout.regionName,
    deliveryFee: 0,
    items: checkout.items,
    subtotal: checkout.subtotal,
    total: checkout.subtotal,
    amountPesewas: checkout.subtotalPesewas,
    currency: "GHS",
    paymentMethod: "Paystack Online (GHS)",
    paymentRef: reference,
    paymentStatus: "initializing",
    status: "Awaiting Paystack payment",
    statusCode: "payment_pending",
    timeline:
      `Dispatches to ${checkout.customer.address} (delivery time to be confirmed)`,
    notes: checkout.customer.notes || "None",
  };

  await saveOrder(order);
  try {
    const callbackUrl = Deno.env.get("STOREFRONT_URL") ??
      "https://darnjoel.github.io/Jewels-by-J/";
    const transaction = await paystackRequest(
      "/transaction/initialize",
      secretKey,
      {
        email: checkout.customer.email,
        amount: checkout.subtotalPesewas,
        currency: "GHS",
        reference,
        callback_url: callbackUrl,
        channels: ["mobile_money", "card", "bank_transfer"],
        metadata: {
          order_id: orderId,
          custom_fields: [
            {
              display_name: "Order ID",
              variable_name: "order_id",
              value: orderId,
            },
          ],
        },
      },
    );

    let authorizationUrl: URL;
    try {
      authorizationUrl = new URL(transaction.authorization_url);
    } catch {
      throw new StoreError(
        502,
        "Paystack returned an invalid checkout response.",
      );
    }
    if (
      transaction.reference !== reference ||
      authorizationUrl.protocol !== "https:" ||
      authorizationUrl.hostname !== "checkout.paystack.com"
    ) {
      throw new StoreError(
        502,
        "Paystack returned an invalid checkout response.",
      );
    }

    const updatedAt = new Date().toISOString();
    const { error } = await adminDb.from("orders").update({
      payment_status: "pending",
      updated_at: updatedAt,
      order_data: { ...order, paymentStatus: "pending", updatedAt },
    }).eq("id", orderId);
    if (error) {
      throw new StoreError(503, "The order status could not be updated.");
    }

    return {
      authorizationUrl: authorizationUrl.toString(),
      reference,
      orderId,
      amount: checkout.subtotal,
      currency: "GHS",
      items: checkout.items.map(({ id, title, option, qty, price }) => ({
        id,
        title,
        option,
        qty,
        price,
      })),
    };
  } catch (error) {
    await setPaymentStatus(
      { id: orderId, order_data: order },
      "initialization_failed",
    );
    throw error;
  }
}

async function validWebhookSignature(
  rawBody: Uint8Array,
  signature: string | null,
  secretKey: string,
) {
  if (!signature || !/^[a-f0-9]{128}$/i.test(signature)) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretKey),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );
  const bodyCopy = new Uint8Array(rawBody.byteLength);
  bodyCopy.set(rawBody);
  const expected = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, bodyCopy.buffer),
  );
  const supplied = Uint8Array.from(
    signature.match(/.{2}/g)!,
    (part) => parseInt(part, 16),
  );
  if (supplied.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= expected[index] ^ supplied[index];
  }
  return difference === 0;
}

function publicOrder(order: Record<string, unknown>) {
  const {
    id,
    date,
    createdAt,
    customerName,
    customerPhone,
    customerEmail,
    address,
    region,
    regionName,
    items,
    subtotal,
    total,
    currency,
    paymentMethod,
    paymentRef,
    paymentStatus,
    status,
    statusCode,
    timeline,
    notes,
  } = order;
  return {
    id,
    date,
    createdAt,
    customerName,
    customerPhone,
    customerEmail,
    address,
    region,
    regionName,
    items,
    subtotal,
    total,
    currency,
    paymentMethod,
    paymentRef,
    paymentStatus,
    status,
    statusCode,
    timeline,
    notes,
  };
}

function requireOrderItems(
  order: Record<string, unknown>,
): Record<string, unknown>[] {
  if (
    !Array.isArray(order.items) ||
    order.items.some((item) =>
      !item || typeof item !== "object" || Array.isArray(item)
    )
  ) {
    throw new StoreError(500, "The stored order data is invalid.");
  }
  return order.items as Record<string, unknown>[];
}

export async function verifyCheckout(reference: unknown, secretKey: string) {
  requireSecret(secretKey);
  if (
    typeof reference !== "string" || !/^[A-Za-z0-9_-]{8,100}$/.test(reference)
  ) {
    throw new StoreError(400, "The payment reference is invalid.");
  }

  const { data: row, error } = await adminDb
    .from("orders")
    .select(
      "id, payment_method, payment_status, payment_ref, amount_pesewas, currency, customer_email, order_data",
    )
    .eq("payment_ref", reference)
    .maybeSingle();
  if (error) {
    console.error("Could not retrieve Paystack order:", error.message);
    throw new StoreError(503, "The order could not be loaded.");
  }
  if (!row) {
    throw new StoreError(404, "No order matches this payment reference.");
  }

  const order = getOrderData(row);
  if (row.payment_status === "paid") {
    return {
      status: "paid",
      orderId: row.id,
      amount: order.total,
      currency: order.currency,
      items: requireOrderItems(order).map((item) => ({
        id: item.id,
        title: item.title,
        option: item.option,
        qty: item.qty,
        price: item.price,
        img: item.img,
      })),
      paymentMethod: order.paymentMethod,
    };
  }

  const transaction = await paystackRequest(
    `/transaction/verify/${encodeURIComponent(reference)}`,
    secretKey,
  );
  if (transaction.reference !== reference) {
    await setPaymentStatus(row, "verification_mismatch");
    return { status: "review", orderId: row.id };
  }

  if (transaction.status !== "success") {
    const paymentStatus = transaction.status === "failed"
      ? "failed"
      : "pending";
    if (paymentStatus === "failed") await setPaymentStatus(row, paymentStatus);
    return { status: paymentStatus, orderId: row.id };
  }

  const metadata =
    transaction.metadata && typeof transaction.metadata === "object"
      ? transaction.metadata
      : {};
  const { data: result, error: rpcError } = await adminDb.rpc(
    "mark_paystack_order_paid",
    {
      p_order_id: row.id,
      p_reference: reference,
      p_amount: Number(transaction.amount),
      p_currency: transaction.currency,
      p_email: transaction.customer?.email ?? "",
      p_metadata_order_id: metadata.order_id ?? null,
    },
  );
  if (rpcError) {
    console.error(
      "Could not commit verified Paystack payment:",
      rpcError.message,
    );
    throw new StoreError(
      503,
      "Payment was verified but the order status could not be updated.",
    );
  }
  if (result.status === "not_found") {
    throw new StoreError(404, "No order matches this payment reference.");
  }
  if (result.status === "review") return { status: "review", orderId: row.id };

  const paidOrder = result.order as Record<string, unknown>;
  return {
    status: "paid",
    orderId: paidOrder.id,
    amount: paidOrder.total,
    currency: paidOrder.currency,
    items: (paidOrder.items as Record<string, unknown>[] || []).map((item) => ({
      id: item.id,
      title: item.title,
      option: item.option,
      qty: item.qty,
      price: item.price,
      img: item.img,
    })),
    paymentMethod: paidOrder.paymentMethod,
  };
}

export async function verifyWebhook(request: Request, secretKey: string) {
  const rawBody = new Uint8Array(await request.arrayBuffer());
  const signature = request.headers.get("x-paystack-signature");
  if (!await validWebhookSignature(rawBody, signature, secretKey)) {
    throw new StoreError(401, "Invalid webhook signature.");
  }
  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(rawBody));
  } catch {
    throw new StoreError(400, "Invalid webhook request.");
  }
  if (payload?.event !== "charge.success") return { received: true };
  const result = await verifyCheckout(payload?.data?.reference, secretKey);
  return { received: true, status: result.status };
}
