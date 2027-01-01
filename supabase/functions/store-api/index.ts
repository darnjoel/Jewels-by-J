import {
  adminDb,
  consumeRateLimit,
  corsHeaders,
  createErrorResponse,
  createOrderId,
  getOrderData,
  getStoreAdminByEmail,
  jsonResponse,
  loadLiveCatalogOverrides,
  ORDER_STATUSES,
  requireAdmin,
  requireUser,
  saveOrder,
  StoreError,
} from "../_shared/backend.ts";
import {
  CheckoutError,
  normalizeCheckoutRequest,
} from "../_shared/catalog.mjs";
import { initializeCheckout, verifyCheckout } from "../_shared/payments.ts";

function normalizedPhone(value: unknown) {
  return typeof value === "string" ? value.replace(/\D/g, "") : "";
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

async function createManualOrder(data: Record<string, unknown>) {
  if (
    !["Direct MoMo Transfer", "Pay on Delivery (Accra Metro)"].includes(
      String(data?.paymentMethod),
    )
  ) {
    throw new StoreError(400, "Select a supported manual payment method.");
  }
  if (
    data.paymentMethod === "Direct MoMo Transfer" &&
    (typeof data.paymentReference !== "string" ||
      !/^[A-Za-z0-9_-]{5,100}$/.test(data.paymentReference))
  ) {
    throw new StoreError(400, "Enter a valid Mobile Money transaction ID.");
  }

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
  if (
    data.paymentMethod === "Pay on Delivery (Accra Metro)" &&
    !["accra-std", "accra-exp", "tema"].includes(checkout.region)
  ) {
    throw new StoreError(
      412,
      "Pay on Delivery is available in Greater Accra only.",
    );
  }

  const now = new Date().toISOString();
  const isDelivery = data.paymentMethod === "Pay on Delivery (Accra Metro)";
  const orderId = createOrderId();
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
    currency: "GHS",
    paymentMethod: data.paymentMethod,
    paymentRef: isDelivery
      ? `POD-${checkout.region.toUpperCase()}-${
        crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()
      }`
      : data.paymentReference,
    paymentStatus: isDelivery ? "payment_on_delivery" : "manual_review",
    status: isDelivery
      ? "Order Placed (Pay on Delivery)"
      : "Payment Awaiting Verification",
    statusCode: isDelivery ? "placed" : "payment_pending",
    timeline:
      `Dispatches to ${checkout.customer.address} (delivery time to be confirmed)`,
    notes: checkout.customer.notes || "None",
  };

  await saveOrder(order);
  return order;
}

async function trackOrder(data: Record<string, unknown>) {
  const orderId = typeof data?.orderId === "string"
    ? data.orderId.trim().toUpperCase()
    : "";
  const contact = typeof data?.contact === "string" ? data.contact.trim() : "";
  if (
    !/^JBJ-\d{8}-[A-F0-9]{24}$/.test(orderId) || !contact ||
    contact.length > 254
  ) {
    throw new StoreError(
      400,
      "Enter a valid order ID and the phone number or email used at checkout.",
    );
  }
  const { data: row, error } = await adminDb
    .from("orders")
    .select("id, order_data")
    .eq("id", orderId)
    .maybeSingle();
  if (error) {
    console.error("Could not retrieve tracking order:", error.message);
    throw new StoreError(503, "Order tracking is temporarily unavailable.");
  }
  if (!row) throw new StoreError(404, "No order matches those details.");
  const order = getOrderData(row);
  const matches = contact.includes("@")
    ? contact.toLowerCase() === String(order.customerEmail || "").toLowerCase()
    : normalizedPhone(contact) !== "" &&
      normalizedPhone(contact) === normalizedPhone(order.customerPhone);
  if (!matches) throw new StoreError(404, "No order matches those details.");
  return publicOrder(order);
}

async function listAdminOrders() {
  const { data, error } = await adminDb
    .from("orders")
    .select("order_data")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) {
    console.error("Could not load administrator orders:", error.message);
    throw new StoreError(503, "Orders could not be loaded.");
  }
  return (data ?? []).map((row) => publicOrder(getOrderData(row)));
}

async function checkStoreConnection() {
  const { error } = await adminDb.from("orders").select("id").limit(1);
  if (error) {
    console.error("Supabase orders table check failed:", error.message);
    throw new StoreError(503, "The Supabase orders table is not ready.");
  }
  return { connected: true };
}

async function updateAdminOrderStatus(data: Record<string, unknown>) {
  const orderId = typeof data?.orderId === "string"
    ? data.orderId.trim().toUpperCase()
    : "";
  const statusCode = data?.statusCode;
  if (
    !/^JBJ-\d{8}-[A-F0-9]{24}$/.test(orderId) ||
    !Object.hasOwn(ORDER_STATUSES, String(statusCode))
  ) {
    throw new StoreError(400, "The order or status is invalid.");
  }
  const { data: order, error } = await adminDb.rpc(
    "update_store_order_status",
    {
      p_order_id: orderId,
      p_status_code: statusCode,
    },
  );
  if (error) {
    const status = error.message.includes("could not be found")
      ? 404
      : error.message.includes("Paystack must verify")
      ? 412
      : 400;
    throw new StoreError(status, error.message);
  }
  return publicOrder(order);
}

async function getAdminSession(request: Request) {
  const user = await requireUser(request);
  if (!user.email || !user.email_confirmed_at) {
    return { isAdmin: false, isOwner: false, role: null, fullName: null };
  }
  const adminRecord = await getStoreAdminByEmail(user.email);
  if (!adminRecord) {
    return { isAdmin: false, isOwner: false, role: null, fullName: null };
  }

  // Keep store_admins.user_id linked to the authenticated account.
  if (adminRecord.user_id !== user.id) {
    await adminDb
      .from("store_admins")
      .update({ user_id: user.id, updated_at: new Date().toISOString() })
      .eq("email", adminRecord.email);
  }

  return {
    isAdmin: user.app_metadata?.admin === true,
    isOwner: adminRecord.role === "owner",
    isRegisteredAdmin: true,
    role: adminRecord.role,
    fullName: adminRecord.full_name,
  };
}

async function bootstrapStoreAdmin(request: Request) {
  const user = await requireUser(request);
  if (!user.email || !user.email_confirmed_at) {
    throw new StoreError(
      403,
      "Sign in with a verified store administrator account to activate access.",
    );
  }
  const adminRecord = await getStoreAdminByEmail(user.email);
  if (!adminRecord) {
    throw new StoreError(
      403,
      "This account is not listed as a store administrator in the database.",
    );
  }
  const { error: linkError } = await adminDb
    .from("store_admins")
    .update({ user_id: user.id, updated_at: new Date().toISOString() })
    .eq("email", adminRecord.email);
  if (linkError) {
    console.error("Could not link store admin user_id:", linkError.message);
  }
  const { error } = await adminDb.auth.admin.updateUserById(user.id, {
    app_metadata: {
      ...user.app_metadata,
      admin: true,
      admin_role: adminRecord.role,
    },
  });
  if (error) {
    console.error(
      "Could not enable the store administrator role:",
      error.message,
    );
    throw new StoreError(503, "Administrator access could not be activated.");
  }
  return {
    status: "admin-enabled",
    role: adminRecord.role,
    fullName: adminRecord.full_name,
    refreshSession: true,
  };
}

async function upsertAdminProduct(data: Record<string, unknown>) {
  const id = typeof data?.id === "string" ? data.id.trim() : "";
  const title = typeof data?.title === "string" ? data.title.trim() : "";
  const price = Number(data?.price);
  if (!id || !title || !Number.isFinite(price) || price <= 0) {
    throw new StoreError(400, "Enter a valid product ID, title, and price.");
  }

  const originalPriceRaw = data?.originalPrice;
  const originalPrice = originalPriceRaw !== null && originalPriceRaw !== undefined && originalPriceRaw !== ""
    ? Number(originalPriceRaw)
    : null;
  const options = Array.isArray(data?.options)
    ? data.options.map((o) => String(o).trim()).filter(Boolean)
    : [];
  const status = data?.status === "unavailable" ? "unavailable" : "available";
  const inStock = status === "available" && data?.inStock !== false;

  const row = {
    id,
    title,
    category: typeof data?.category === "string" ? data.category.trim() : "necklaces",
    category_name: typeof data?.categoryName === "string" ? data.categoryName.trim() : "Nameplate Necklaces",
    price: Math.round(price * 100) / 100,
    original_price: Number.isFinite(originalPrice) && (originalPrice as number) > 0
      ? Math.round((originalPrice as number) * 100) / 100
      : null,
    metal: typeof data?.metal === "string" ? data.metal.trim() : "",
    badge: typeof data?.badge === "string" ? data.badge.trim() : "",
    badge_type: typeof data?.badgeType === "string" ? data.badgeType.trim() : "",
    status,
    in_stock: inStock,
    options,
    description: typeof data?.description === "string" ? data.description.trim() : "",
    img: typeof data?.img === "string" && data.img.trim() ? data.img.trim() : "images/jerrilyn.jpg",
    is_new: data?.isNew === true,
    updated_at: new Date().toISOString(),
  };

  const { error } = await adminDb
    .from("store_products")
    .upsert(row, { onConflict: "id" });

  if (error) {
    console.error("Could not save product in database:", error.message);
    throw new StoreError(503, "Could not save product price in database.");
  }
  return row;
}

async function deleteAdminProductRow(data: Record<string, unknown>) {
  const id = typeof data?.id === "string" ? data.id.trim() : "";
  if (!id || id === "custom-base") {
    throw new StoreError(400, "A valid product ID is required.");
  }
  const { error } = await adminDb.from("store_products").delete().eq("id", id);
  if (error) {
    console.error("Could not delete product from database:", error.message);
    throw new StoreError(503, "Could not delete product from database.");
  }
  return { deleted: id };
}

async function upsertAdminVideo(data: Record<string, unknown>) {
  const id = typeof data?.id === "string" ? data.id.trim() : "";
  const title = typeof data?.title === "string" ? data.title.trim() : "";
  const tag = typeof data?.tag === "string" && data.tag.trim()
    ? data.tag.trim()
    : "Client Cam";
  const videoUrl = typeof data?.video === "string"
    ? data.video.trim()
    : (typeof data?.video_url === "string" ? data.video_url.trim() : "");
  const sortOrder = Number.isFinite(Number(data?.sortOrder))
    ? Math.floor(Number(data.sortOrder))
    : 100;

  if (!id || !title || !videoUrl) {
    throw new StoreError(400, "Enter a valid video title and video URL or path.");
  }
  if (!/^(https?:\/\/|videos\/)/i.test(videoUrl)) {
    throw new StoreError(
      400,
      "Video URL must start with https://, http://, or videos/.",
    );
  }

  const row = {
    id,
    title,
    tag,
    video_url: videoUrl,
    sort_order: sortOrder,
  };

  const { error } = await adminDb
    .from("client_videos")
    .upsert(row, { onConflict: "id" });

  if (error) {
    console.error("Could not save client video in database:", error.message);
    throw new StoreError(503, "Could not save client video in database.");
  }
  return row;
}

async function deleteAdminVideoRow(data: Record<string, unknown>) {
  const id = typeof data?.id === "string" ? data.id.trim() : "";
  if (!id) {
    throw new StoreError(400, "A valid video ID is required.");
  }

  const { data: existing } = await adminDb
    .from("client_videos")
    .select("video_url")
    .eq("id", id)
    .maybeSingle();

  const { error } = await adminDb.from("client_videos").delete().eq("id", id);
  if (error) {
    console.error("Could not delete client video from database:", error.message);
    throw new StoreError(503, "Could not delete client video from database.");
  }

  // Clean up Supabase Storage file if this video was uploaded to client-videos bucket.
  const storedUrl = String(existing?.video_url ?? "");
  const bucketMarker = "/storage/v1/object/public/client-videos/";
  const markerIndex = storedUrl.indexOf(bucketMarker);
  if (markerIndex !== -1) {
    const objectPath = decodeURIComponent(storedUrl.slice(markerIndex + bucketMarker.length));
    if (objectPath) {
      await adminDb.storage.from("client-videos").remove([objectPath]).catch(() => {});
    }
  }

  return { deleted: id };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(request) });
  }
  if (request.method !== "POST") {
    return jsonResponse(request, { error: "Method not allowed." }, 405);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new StoreError(400, "A valid store operation is required.");
    }
    body = parsed as Record<string, unknown>;
  } catch (error) {
    if (error instanceof StoreError) return createErrorResponse(request, error);
    return jsonResponse(request, {
      error: "The request body must be valid JSON.",
    }, 400);
  }

  try {
    const action = body?.action;
    switch (action) {
      case "initializePaystackCheckout":
        await consumeRateLimit(request, action, 6);
        return jsonResponse(request, {
          data: await initializeCheckout(
            body,
            Deno.env.get("PAYSTACK_SECRET_KEY") ?? "",
          ),
        });
      case "verifyPaystackCheckout":
        await consumeRateLimit(request, action, 12);
        return jsonResponse(request, {
          data: await verifyCheckout(
            body?.reference,
            Deno.env.get("PAYSTACK_SECRET_KEY") ?? "",
          ),
        });
      case "createManualOrder":
        await consumeRateLimit(request, action, 10);
        return jsonResponse(request, { data: await createManualOrder(body) });
      case "trackOrder":
        await consumeRateLimit(request, action, 30);
        return jsonResponse(request, { data: await trackOrder(body) });
      case "listAdminOrders":
        await requireAdmin(request);
        return jsonResponse(request, { data: await listAdminOrders() });
      case "checkStoreConnection":
        await requireAdmin(request);
        return jsonResponse(request, { data: await checkStoreConnection() });
      case "updateAdminOrderStatus":
        await requireAdmin(request);
        return jsonResponse(request, {
          data: await updateAdminOrderStatus(body),
        });
      case "getAdminSession":
        return jsonResponse(request, {
          data: await getAdminSession(request),
        });
      case "bootstrapStoreAdmin":
        return jsonResponse(request, {
          data: await bootstrapStoreAdmin(request),
        });
      case "upsertAdminProduct":
        await requireAdmin(request);
        return jsonResponse(request, {
          data: await upsertAdminProduct(body),
        });
      case "deleteAdminProduct":
        await requireAdmin(request);
        return jsonResponse(request, {
          data: await deleteAdminProductRow(body),
        });
      case "upsertAdminVideo":
        await requireAdmin(request);
        return jsonResponse(request, {
          data: await upsertAdminVideo(body),
        });
      case "deleteAdminVideo":
        await requireAdmin(request);
        return jsonResponse(request, {
          data: await deleteAdminVideoRow(body),
        });
      default:
        throw new StoreError(404, "Unknown store operation.");
    }
  } catch (error) {
    return createErrorResponse(request, error);
  }
});
