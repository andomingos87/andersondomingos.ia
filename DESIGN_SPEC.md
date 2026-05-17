# Design Spec — Landing Page
## Anderson Domingos .IA

---

## 1. Identidade Visual

### Logotipo
```
Anderson          ← Cormorant Garamond, uppercase, letter-spacing: 6px, cor: #E07830
Domingos.         ← Outfit Semibold 34px, cor: #F5EDE4 | ponto final em Cormorant Italic, cor: #E07830
```

Tagline: *Modelos femininas com inteligência artificial*
→ Cormorant Garamond Italic, 12px, letter-spacing: 2px, cor: #5A4A38

---

## 2. Tokens de Design

### Cores

| Token | Hex | Uso |
|---|---|---|
| `--color-primary` | `#E07830` | CTAs, destaques, links, bordas de acento |
| `--color-bg` | `#0C0C0C` | Fundo principal |
| `--color-surface` | `#111111` | Cards, seções alternadas |
| `--color-surface-warm` | `#2A1A0E` | Superfícies com calor, hover states |
| `--color-text-primary` | `#F5EDE4` | Títulos principais |
| `--color-text-secondary` | `#C8B8A8` | Corpo de texto |
| `--color-text-muted` | `#5A4A38` | Labels, metadados, placeholders |
| `--color-border` | `#1C1C1C` | Bordas padrão (0.5px) |
| `--color-border-accent` | `#3A2010` | Bordas com calor |

### Tipografia

| Fonte | Uso | Peso | Google Fonts |
|---|---|---|---|
| Outfit | Títulos, UI, corpo | 300 / 400 / 600 | `Outfit:wght@300;400;600` |
| Cormorant Garamond | Destaques, taglines, itálicos | 400 / 600 | `Cormorant+Garamond:ital,wght@0,400;0,600;1,400` |

```css
/* Import */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Outfit:wght@300;400;600&display=swap');
```

### Escala Tipográfica

| Elemento | Fonte | Tamanho | Peso | Cor |
|---|---|---|---|---|
| Hero headline | Outfit | 48–64px | 600 | `#F5EDE4` |
| Destaque itálico | Cormorant Garamond Italic | 48–64px | 400 | `#E07830` |
| Subtítulo de seção | Cormorant Garamond | 22–28px | 400 | `#E07830` |
| Corpo | Outfit | 16px | 400 | `#C8B8A8` |
| Label / overline | Outfit | 10–11px | 400 | `#5A4A38` — uppercase, letter-spacing: 3px |
| CTA button | Outfit | 14px | 600 | — |

### Espaçamento
```
--space-xs:  8px
--space-sm:  16px
--space-md:  32px
--space-lg:  64px
--space-xl:  96px
--space-2xl: 128px
```

### Bordas e Raios
```
--radius-sm:  4px
--radius-md:  8px
--radius-lg:  12px
--border-default: 0.5px solid #1C1C1C
--border-accent:  0.5px solid #3A2010
--border-highlight: 2px solid #E07830   (apenas para card em destaque)
```

---

## 3. Estrutura da Landing Page

### Seção 1 — Hero
**Layout:** Full viewport height, fundo `#0C0C0C`, imagem de modelo IA ao lado direito (ou background com overlay escuro).

**Conteúdo:**
```
OVERLINE:  Anderson Domingos .IA          ← label uppercase amber
HEADLINE:  Crie modelos femininas
           com qualidade de estúdio.      ← Outfit 600, branco
DESTAQUE:  Usando só IA.                  ← Cormorant Italic, amber
BODY:      Acesse gratuitamente os prompts que uso
           pra gerar imagens realistas em minutos —
           sem fotógrafa, modelo ou estúdio.
CTA:       [ Quero acesso gratuito → ]    ← botão primário
```

**Estilo do botão primário:**
```css
background: #E07830;
color: #0C0C0C;
font-family: 'Outfit', sans-serif;
font-size: 14px;
font-weight: 600;
padding: 14px 32px;
border-radius: 4px;
border: none;
letter-spacing: 1px;
```

---

### Seção 2 — Prova Visual
**Layout:** Grid de 3 imagens lado a lado, sem texto, padding generoso.
**Fundo:** `#0C0C0C`
**Instrução:** Usar as melhores imagens geradas — modelo com roupa, modelo com produto, close de rosto.

**Caption abaixo do grid:**
```
LABEL:  100% gerado com IA · sem estúdio · sem modelo real
        ← Cormorant Italic, 14px, cor: #5A4A38, centralizado
```

---

### Seção 3 — Problema
**Fundo:** `#111111`
**Layout:** Centralizado, max-width 600px

**Conteúdo:**
```
OVERLINE:  o problema
HEADLINE:  Você já tentou criar fotos de produto com modelo
           e o resultado pareceu falso?
BODY:      A maioria erra porque usa o prompt errado —
           não a ferramenta errada.
```

---

### Seção 4 — Solução / O que você recebe
**Fundo:** `#0C0C0C`
**Layout:** Overline + headline + lista de 3 itens em cards

**Conteúdo:**
```
OVERLINE:  o que você vai receber
HEADLINE:  Os prompts exatos que uso no dia a dia

CARD 1:  Os prompts
         Para modelos com roupas e produtos — prontos pra usar.

CARD 2:  Exemplos reais
         Resultado de cada prompt, sem filtro.

CARD 3:  Como adaptar
         Pra qualquer produto, roupa ou estilo visual.
```

**Estilo dos cards:**
```css
background: #111111;
border: 0.5px solid #1C1C1C;
border-top: 2px solid #E07830;
border-radius: 0 0 8px 8px;
padding: 24px;
```

---

### Seção 5 — Objeções
**Fundo:** `#111111`
**Layout:** 2 colunas, pergunta + resposta

| Pergunta | Resposta |
|---|---|
| Precisa saber programar? | Não. Você cola o prompt, gera a imagem. É isso. |
| Funciona em qual ferramenta? | [Nome da ferramenta]. Gratuita pra começar. |
| Quanto tempo leva? | Menos de 5 minutos por imagem. |

---

### Seção 6 — CTA Final
**Fundo:** `#2A1A0E` (superfície quente)
**Layout:** Centralizado

**Conteúdo:**
```
HEADLINE:  Acesse agora.
DESTAQUE:  É gratuito.             ← Cormorant Italic, amber
BODY:      Sem spam. Só conteúdo que gera resultado.
CTA:       [ Quero os prompts → ]
MICRO:     Já são X pessoas com acesso  ← social proof
```

---

## 4. Componentes Globais

### Navbar
```
Logo (esquerda)  |  [Quero acesso →] (direita, botão outline amber)
Fundo: transparente com backdrop-blur ao scrollar
Borda inferior: 0.5px solid #1C1C1C ao scrollar
```

### Footer
```
Anderson Domingos .IA
© 2025 · @andersondomingos.ia
Fundo: #0C0C0C | Texto: #5A4A38
```

---

## 5. Comportamento e Animações
- **Entrada:** Fade-in com `animation-delay` escalonado por elemento (0ms, 100ms, 200ms)
- **Scroll:** Seções entram com `translateY(20px) → 0` + `opacity: 0 → 1` usando IntersectionObserver
- **Hover no CTA:** `background: #c05a18` (amber escurecido), `transform: translateY(-1px)`
- **Hover nos cards:** `border-color: #3A2010`, `background: #161616`

---

## 6. Responsividade

| Breakpoint | Comportamento |
|---|---|
| Mobile < 768px | Stack vertical, hero sem imagem lateral, grid de imagens 1 coluna |
| Tablet 768–1024px | Grid de imagens 2 colunas, hero com imagem em background |
| Desktop > 1024px | Layout completo, hero 2 colunas, grid 3 colunas |

---

## 7. Meta / SEO
```html
<title>Anderson Domingos .IA — Prompts para modelos femininas com IA</title>
<meta name="description" content="Acesse gratuitamente os prompts para criar modelos femininas ultra-realistas com roupas e produtos usando IA." />
<meta property="og:image" content="[melhor imagem gerada]" />
```
