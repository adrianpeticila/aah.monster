import catalog from "../../api/catalog.json";

const HOST = "https://aah.monster";
const ALL_RAILS = ["stripe_hosted", "x402", "zeroclick", "free", "inquiry"];
const MAX_BODY_BYTES = 65536;
const CORS_EXTRA = { "Access-Control-Allow-Origin": "*" };

function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

function productById(id) {
  return catalog.find((p) => p.id === id) || null;
}

function newOrderToken() {
  return crypto.randomUUID().replace(/-/g, "");
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function deliveryUrl(token) {
  return `${HOST}/api/agent/deliveries/${token}`;
}

function stripeUrl(product) {
  return `${HOST}/checkout/${product.id}`;
}

function buildBuyResponse(order, product, env) {
  if (order.rail === "free") {
    return {
      status: 200,
      payload: {
        checkout_type: "free",
        product_id: order.product_id,
        order_token: order.token,
        rail: "free",
        status: "paid",
        price_cents: order.price_cents,
        currency: "EUR",
        delivery_url: deliveryUrl(order.token),
      },
    };
  }
  if (order.rail === "stripe_hosted") {
    return {
      status: 200,
      payload: {
        checkout_type: "stripe_hosted",
        product_id: order.product_id,
        order_token: order.token,
        rail: "stripe_hosted",
        status: "awaiting_payment",
        price_cents: order.price_cents,
        currency: "EUR",
        checkout_url: stripeUrl(product),
        delivery_url: deliveryUrl(order.token),
      },
    };
  }
  const payTo = env.X402_PAYTO_ADDRESS || null;
  return {
    status: 402,
    payload: {
      error: "payment_required",
      product_id: order.product_id,
      order_token: order.token,
      status: "awaiting_payment",
      price_cents: order.price_cents,
      currency: "EUR",
      rail: order.rail,
      settlement: {
        cap_usd_daily: 20,
        currency: "USDC",
        webhook: `${HOST}/api/agent/payments/webhook`,
        signature_header: "X-Signature",
        algorithm: "hmac-sha256",
      },
      payment: {
        protocol: order.rail,
        asset: "USDC",
        pay_to: payTo,
        note: payTo ? "Settle USDC to pay_to, then POST the settlement webhook above." : "No x402 settlement address configured on this deployment.",
      },
      delivery_url: deliveryUrl(order.token),
    },
  };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Idempotency-Key",
        },
      });
    }

    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, CORS_EXTRA);
    if (!env.AGENT_STORE) return json({ error: "storage_unavailable", detail: "AGENT_STORE KV binding missing" }, 503, CORS_EXTRA);

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ error: "malformed_body", detail: "payload exceeds 64KB" }, 400, CORS_EXTRA);
    
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: "malformed_body", detail: "invalid JSON" }, 400, CORS_EXTRA); }
    
    const productId = typeof body.product_id === "string" ? body.product_id.trim() : "";
    if (!productId) return json({ error: "invalid_request", detail: "product_id is required" }, 400, CORS_EXTRA);

    const identity = body.agent_id || body.email;
    if (!identity) return json({ error: "identity_required", detail: "agent_id or email is required" }, 400, CORS_EXTRA);

    const ip = request.headers.get("CF-Connecting-IP") || "127.0.0.1";
    const idemRaw = request.headers.get("Idempotency-Key");
    
    if (idemRaw && idemRaw.length <= 200) {
      const idemHash = await sha256Hex(`${ip}|${identity}|${idemRaw}`);
      const recRaw = await env.AGENT_STORE.get(`idem:${idemHash}`);
      if (recRaw) {
        const orderRaw = await env.AGENT_STORE.get(`order:${recRaw}`);
        if (orderRaw) {
          const order = JSON.parse(orderRaw);
          const product = productById(order.product_id);
          const built = buildBuyResponse(order, product, env);
          return json(built.payload, built.status, { ...CORS_EXTRA, "Idempotency-Replayed": "true" });
        }
      }
    }

    const product = productById(productId);
    if (!product) return json({ error: "unknown_product", product_id: productId }, 404, CORS_EXTRA);

    let defaultRail = "stripe_hosted";
    if (product.checkout_type === "free") defaultRail = "free";
    const rail = body.rail === undefined ? defaultRail : body.rail;
    if (typeof rail !== "string" || !ALL_RAILS.includes(rail)) return json({ error: "unknown_rail", rail, allowed: ALL_RAILS }, 400, CORS_EXTRA);

    const nowIso = new Date().toISOString();
    const order = {
      token: newOrderToken(),
      product_id: product.id,
      price_cents: product.price_cents,
      currency: "EUR",
      rail,
      agent_id: body.agent_id || null,
      email: body.email || null,
      ip,
      status: rail === "free" ? "paid" : "awaiting_payment",
      created_at: nowIso,
      paid_at: rail === "free" ? nowIso : null,
    };

    await env.AGENT_STORE.put(`order:${order.token}`, JSON.stringify(order));
    if (idemRaw && idemRaw.length <= 200) {
      const idemHash = await sha256Hex(`${ip}|${identity}|${idemRaw}`);
      await env.AGENT_STORE.put(`idem:${idemHash}`, order.token, { expirationTtl: 86400 * 7 });
    }

    const built = buildBuyResponse(order, product, env);
    return json(built.payload, built.status, CORS_EXTRA);
  },
};
