# Cerratins Tecnologia — Site institucional

Site institucional da **Cerratins Tecnologia**, marca-mãe de tecnologia do Tocantins.  
Conceito: **Cerrado + Tocantins** — “Tecnologia que nasce no Cerrado”.

Stack: **Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion**.

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.example .env.local

# 3. Desenvolvimento
npm run dev

# 4. Build de produção
npm run build
npm start
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (write) |
| `npm run format:check` | Prettier (check) |

### Deploy (Vercel)

1. Conecte o repositório na Vercel.
2. Configure as variáveis de `.env.example` no painel.
3. Deploy automático a cada push.

---

## Arquitetura

```
src/
  app/                  # Rotas (App Router), API, SEO (sitemap/robots)
  components/
    layout/             # Header, Footer, Logo, shell
    providers/          # ThemeProvider
    sections/           # Seções da home (Hero, Serviços, Contato…)
    ui/                 # Primitivos reutilizáveis (Button, Input…)
  content/              # TODO o texto editável (fonte da verdade)
  lib/
    contact/            # Schema Zod + adapter de envio (console/resend)
    seo.ts              # Metadata + JSON-LD
    utils.ts            # cn(), WhatsApp URL, absoluteUrl
  styles via app/globals.css  # Design tokens centralizados
public/brand/           # SVGs oficiais da marca
```

### Princípios

1. **Conteúdo ≠ UI** — textos, menu, serviços, FAQ, depoimentos e redes ficam em `src/content/`. Componentes só renderizam.
2. **Tokens centrais** — cores, raios, sombras e tipografia em `src/app/globals.css` (`:root` / `.dark` + `@theme`).
3. **Componentes pequenos** — UI atômica + seções compostas + layout.
4. **Contato desacoplado** — `src/lib/contact/send.ts` escolhe o provedor via `CONTACT_PROVIDER`.
5. **Rotas prontas** — `/servicos`, `/cursos`, `/sobre`, `/contato`, `/blog` já existem (stubs ou formulário).

---

## Identidade visual

Tokens alinhados ao pacote oficial de marca:

| Token | Hex | Uso |
| --- | --- | --- |
| Verde Cerrado | `#0B3B34` | Primária (light) |
| Carvão | `#071A17` | Fundo escuro |
| Areia | `#F7F2E8` | Fundo claro |
| Ouro do Jalapão | `#F5A623` | Destaque / CTA |
| Terracota | `#E8571F` | Acento |
| Névoa | `#BFD3C8` | Secundária |

Tipografia (Google Fonts via `next/font`): **Sora** (títulos) + **Inter** (texto) + **JetBrains Mono** (detalhes técnicos).

Logotipo: componente `<Logo />` em `src/components/layout/Logo.tsx`, assets em `public/brand/`.

---

## Como editar conteúdo

| O quê | Onde |
| --- | --- |
| Nome, slogan, e-mail, WhatsApp | `src/content/site.ts` (+ `.env`) |
| Menu / CTA do header | `src/content/navigation.ts` |
| Hero | `src/content/hero.ts` |
| Quem somos | `src/content/about.ts` |
| Serviços | `src/content/services.ts` |
| Processo | `src/content/process.ts` |
| Diferenciais | `src/content/differentials.ts` |
| Portfólio (placeholders) | `src/content/portfolio.ts` |
| Depoimentos | `src/content/testimonials.ts` |
| FAQ | `src/content/faq.ts` |
| Contato (copy do form) | `src/content/contact.ts` |
| Redes sociais | `src/content/social.ts` |

Trocar um texto **não** exige abrir JSX de seção.

---

## Como adicionar um serviço

1. Inclua um item em `src/content/services.ts` (`id`, `slug`, `title`, `description`, `highlights`, `href`, `icon`).
2. Se precisar de ícone novo, estenda o union `icon` e o `switch` em `ServiceIcon.tsx`.
3. A grade da home atualiza sozinha.

## Como adicionar uma seção na home

1. Crie `src/content/minha-secao.ts` com os dados.
2. Crie `src/components/sections/MinhaSecao.tsx` usando `Section` + `SectionHeading` + `Reveal`.
3. Importe em `src/components/sections/HomePage.tsx`.
4. (Opcional) adicione âncora em `src/content/navigation.ts`.

## Como adicionar uma página

1. Crie `src/app/minha-rota/page.tsx`.
2. Exporte `metadata` com `buildMetadata({ title, description, path })`.
3. Linke no `footerNav` (ou `mainNav`) em `src/content/navigation.ts`.
4. Inclua a rota em `src/app/sitemap.ts`.

---

## Formulário de contato

- Frontend: `ContactForm` → `POST /api/contact`
- Validação: Zod (`src/lib/contact/schema.ts`)
- Envio: `src/lib/contact/send.ts`

### Ser notificado nos envios

```env
CONTACT_PROVIDER=auto
CONTACT_TO_EMAIL=seu@email.com
```

`auto` tenta, nesta ordem, os provedores **configurados**: Web3Forms → Resend → FormSubmit.  
Se o e-mail falhar, o formulário oferece **WhatsApp** com a mensagem preenchida.

**Recomendado (estável):** [Web3Forms](https://web3forms.com) — chave grátis.

```env
CONTACT_PROVIDER=web3forms
WEB3FORMS_ACCESS_KEY=sua_chave
```

**Alternativas:** [FormSubmit](https://formsubmit.co) (no 1º envio, confirme o e-mail de ativação) ou [Resend](https://resend.com).

**Opcional:** webhook (Discord/Slack/Make) em `NOTIFY_WEBHOOK_URL`.

Em desenvolvimento sem envio real: `CONTACT_PROVIDER=console` (com `auto`, o console já entra como último recurso em `next dev`).

---

## SEO e acessibilidade

- Metadata + Open Graph (`lib/seo.ts`)
- `sitemap.xml` e `robots.txt`
- JSON-LD `Organization`
- Skip link, foco visível, `aria-*`, HTML semântico
- `prefers-reduced-motion` respeitado (CSS + Framer Motion)

---

## Convenções de código

- TypeScript estrito; nomes em inglês no código, **copy em pt-BR**.
- Imports com alias `@/`.
- Client components só quando necessário (`"use client"`).
- Sem conteúdo hardcoded em JSX de seção.
- Prettier + ESLint (Next core-web-vitals + prettier).

---

## Fases seguintes (já preparado)

Ver lista no final da entrega / issues futuras:

- Páginas completas de `/servicos`, `/cursos`, `/sobre`
- Blog (MDX ou CMS)
- Cases reais no portfólio
- Depoimentos reais
- Painel administrativo
- Integrações (CRM, newsletter, analytics)
- Área de cursos com matrícula

A estrutura de pastas, rotas, content layer e adapter de contato já antecipam esse crescimento.
