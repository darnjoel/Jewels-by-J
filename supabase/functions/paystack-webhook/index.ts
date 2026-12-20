import {
  corsHeaders,
  createErrorResponse,
  jsonResponse,
  StoreError,
} from "../_shared/backend.ts";
import { verifyWebhook } from "../_shared/payments.ts";

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(request) });
  }
  if (request.method !== "POST") {
    return jsonResponse(request, { error: "Method not allowed." }, 405);
  }

  try {
    const secretKey = Deno.env.get("PAYSTACK_SECRET_KEY") ?? "";
    if (!secretKey.startsWith("sk_")) {
      throw new StoreError(503, "Paystack webhook is not configured.");
    }
    const result = await verifyWebhook(request, secretKey);
    return jsonResponse(request, result);
  } catch (error) {
    return createErrorResponse(request, error);
  }
});
