-- ============================================================================
-- Seed — Prompts placeholder
-- ============================================================================
-- Rodar com: supabase db reset (em dev) ou aplicar manualmente em prod.
-- ============================================================================

insert into public.prompts (title, body, tier, sort_order) values
  -- Free
  (
    'Modelo de pé — pose neutra',
    'photorealistic full-body portrait of a young Brazilian woman, around 24, soft tan skin, wavy dark brown shoulder-length hair, wearing [ROUPA], standing in a softly lit studio with neutral cream backdrop, natural soft daylight from the left, shot on Fujifilm GFX 50R with 110mm f/2 lens, soft skin texture, no smoothing, magazine fashion editorial style.',
    'free',
    10
  ),
  (
    'Selfie no espelho — provador',
    'realistic full-body mirror selfie of a Brazilian woman in her early twenties holding an iPhone 15 in front of her face, wearing [ROUPA], inside a minimalist clothing store fitting room with warm wood walls and a single overhead warm light, soft shadows, slight phone glare reflection, photo style of Instagram fashion influencer, no glamour retouching.',
    'free',
    20
  ),
  (
    'Close de produto na mão',
    'close-up photo of a young woman holding [PRODUTO] near her face, soft natural light from a window, shallow depth of field 50mm f/1.8, focus on the product label, slightly out of focus warm bokeh background, lifestyle photography, natural skin texture.',
    'free',
    30
  ),

  -- Premium
  (
    'Editorial de moda — quadrado',
    '[detalhe premium do prompt]',
    'premium',
    100
  ),
  (
    'Catálogo de ecommerce — fundo branco',
    '[detalhe premium do prompt]',
    'premium',
    110
  ),
  (
    'Lookbook de campanha — rua',
    '[detalhe premium do prompt]',
    'premium',
    120
  ),
  (
    'Produto em uso — beleza',
    '[detalhe premium do prompt]',
    'premium',
    130
  ),
  (
    'Carrossel Instagram — 3 ângulos',
    '[detalhe premium do prompt]',
    'premium',
    140
  )
on conflict do nothing;
