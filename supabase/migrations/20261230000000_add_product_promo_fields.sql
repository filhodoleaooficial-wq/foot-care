-- Promoção: preço antigo (riscado) e selo exibidos no checkout do app
ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS old_price numeric(10,2),
  ADD COLUMN IF NOT EXISTS promo_badge text;

COMMENT ON COLUMN public.products.old_price IS 'Preço "de" exibido riscado na promoção (ex.: 49.90)';
COMMENT ON COLUMN public.products.promo_badge IS 'Selo da promoção exibido no checkout (ex.: "Promoção Especial de Ano Novo")';
