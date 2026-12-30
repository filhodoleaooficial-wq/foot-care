import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function getMpCredentials(supabase: ReturnType<typeof createClient>) {
  const { data } = await supabase
    .from("integration_settings")
    .select("credentials, is_active")
    .eq("integration_name", "mercadopago")
    .single();

  return {
    accessToken: Deno.env.get("MP_ACCESS_TOKEN") || (data?.is_active ? data.credentials?.mp_access_token : null) || "",
    webhookSecret: Deno.env.get("MP_WEBHOOK_SECRET") || (data?.credentials?.mp_webhook_secret || ""),
  };
}

async function validateSignature(req: Request, dataId: string, secret: string): Promise<boolean> {
  if (!secret) return true; // sem segredo configurado, aceita (MP permite)
  const signature = req.headers.get("x-signature") || "";
  const requestId = req.headers.get("x-request-id") || "";
  const parts: Record<string, string> = {};
  for (const kv of signature.split(",")) {
    const [k, v] = kv.split("=");
    if (k && v) parts[k.trim()] = v.trim();
  }
  const ts = parts.ts;
  const v1 = parts.v1;
  if (!ts || !v1) return false;

  const manifest = `id:${dataId};request-id:${requestId};ts:${ts};`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(manifest));
  const hex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex === v1;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    const url = new URL(req.url);
    let type = url.searchParams.get("type") || "";
    let dataId = url.searchParams.get("data.id") || url.searchParams.get("id") || "";

    if (req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      type = type || body?.type || body?.topic || "";
      dataId = dataId || String(body?.data?.id ?? body?.resource?.split("/").pop() ?? "");
    }

    if (type !== "payment" || !dataId) {
      return new Response(JSON.stringify({ received: true, ignored: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const { accessToken, webhookSecret } = await getMpCredentials(supabase);
    if (!accessToken) throw new Error("Mercado Pago não configurado.");

    const valid = await validateSignature(req, dataId, webhookSecret);
    if (!valid) {
      return new Response(JSON.stringify({ error: "invalid signature" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }

    const payRes = await fetch(`https://api.mercadopago.com/v1/payments/${dataId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const payment = await payRes.json();
    if (!payRes.ok) throw new Error(payment?.message || "Erro ao consultar pagamento no MP");

    if (payment.status === "approved" && payment.external_reference) {
      const [clientId, productId] = String(payment.external_reference).split("|");
      if (clientId && productId) {
        await supabase.from("product_purchases").upsert(
          {
            client_id: clientId,
            product_id: productId,
            status: "paid",
            amount: payment.transaction_amount ?? null,
            stripe_session_id: `mp_pay:${payment.id}`,
          },
          { onConflict: "client_id,product_id" }
        );
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: msg }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
