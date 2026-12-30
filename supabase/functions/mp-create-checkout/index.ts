import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function getMpAccessToken(supabase: ReturnType<typeof createClient>): Promise<string> {
  const envToken = Deno.env.get("MP_ACCESS_TOKEN");
  if (envToken) return envToken;

  const { data } = await supabase
    .from("integration_settings")
    .select("credentials, is_active")
    .eq("integration_name", "mercadopago")
    .single();

  if (data?.is_active && data.credentials?.mp_access_token) {
    return data.credentials.mp_access_token;
  }

  throw new Error("Mercado Pago não configurado. Acesse Integrações no painel para adicionar o Access Token.");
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
    const accessToken = await getMpAccessToken(supabase);

    const body = await req.json();
    const productId = String(body?.productId ?? "");
    const clientId = String(body?.clientId ?? "");
    if (!productId || !clientId) throw new Error("productId and clientId are required");

    const { data: product, error: prodErr } = await supabase
      .from("products")
      .select("id, name, price, recurring")
      .eq("id", productId)
      .single();
    if (prodErr || !product) throw new Error("Produto não encontrado");
    if (product.recurring) throw new Error("Produto recorrente deve usar Stripe. Use create-checkout.");
    if (!product.price || product.price <= 0) throw new Error("Produto sem preço configurado.");

    const { data: client } = await supabase
      .from("app_clients")
      .select("id, email")
      .eq("id", clientId)
      .single();

    const origin =
      String(body?.baseUrl ?? "") ||
      req.headers.get("origin") ||
      req.headers.get("referer")?.replace(/\/$/, "") ||
      "";

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";

    const preference = {
      items: [
        {
          id: product.id,
          title: product.name,
          quantity: 1,
          unit_price: Number(product.price),
          currency_id: "BRL",
        },
      ],
      payer: client?.email ? { email: client.email } : undefined,
      external_reference: `${clientId}|${productId}`,
      back_urls: {
        success: `${origin}/payment-success`,
        pending: `${origin}/payment-success?status=pending`,
        failure: `${origin}/payment-canceled`,
      },
      auto_return: "approved",
      notification_url: `${supabaseUrl}/functions/v1/mp-webhook`,
      statement_descriptor: "PESAUDE",
    };

    const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(preference),
    });

    const mpData = await mpRes.json();
    if (!mpRes.ok) {
      throw new Error(mpData?.message || mpData?.error || "Erro ao criar pagamento no Mercado Pago");
    }

    await supabase.from("product_purchases").upsert(
      {
        client_id: clientId,
        product_id: productId,
        status: "pending",
        amount: Number(product.price),
        stripe_session_id: `mp_pref:${mpData.id}`,
      },
      { onConflict: "client_id,product_id" }
    );

    return new Response(JSON.stringify({ url: mpData.init_point, provider: "mercadopago" }), {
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
