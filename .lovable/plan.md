# WalaaPass — Arabic RTL Premium Landing Page

A full single-page landing for **WalaaPass | ولاء باس**, a digital loyalty/coupon platform that pushes branded cards into Apple Wallet & Google Wallet. The page will feel like a premium fintech product ad, fully RTL Arabic, dark-mode, glassmorphism + subtle neon glow, with one interactive card-builder demo.

Note on stack: the project is **TanStack Start + React + TypeScript + Tailwind v4** (not Next.js App Router). I'll keep all other requested tech: Framer Motion, Lucide React, mock state, RTL, responsive. Page lives at `src/routes/index.tsx`.

---

## Design system (added to `src/styles.css`)

Dark theme tokens in `oklch`:

- `--background` Deep Midnight Navy `#050816`
- `--surface-2` `#08111f`
- `--primary` Electric Loyalty Blue `#2563eb`
- `--accent-cyan` Smart Cyan `#22d3ee`
- `--accent-gold` Warm Digital Gold `#f6b73c`
- `--success` Emerald `#10b981`
- `--card` glass `rgba(255,255,255,0.07)`
- `--border` `rgba(255,255,255,0.14)`
- `--foreground` `#ffffff`, `--muted-foreground` `#94a3b8`
- Gradients: hero mesh (blue→cyan→gold), card themes (5 variants)
- Shadows: `--shadow-glow-blue`, `--shadow-glow-gold`, `--shadow-premium`

Typography: load IBM Plex Sans Arabic + Tajawal from Google Fonts in `__root.tsx` head links. Set `dir="rtl"` and `lang="ar"` on `<html>`.

Logo: upload `walaa.png` via `lovable-assets` and import as `walaaLogo`.

---

## Page structure (sections, all in `src/routes/index.tsx` composed from components)

1. **Navbar** — fixed, glass, scroll-opacity. Logo + links (الرئيسية، كيف يعمل، التصاميم، القطاعات، لوحة التحكم، الأسعار) + CTAs (جرّب النظام / شاهد العرض).
2. **HeroSection** — headline "خلّي عرضك يبقى في محفظة عميلك" + sub + 2 CTAs + animated phone mockup containing a WalaaPass card (Café Nova, 3/5 points, QR, Apple/Google Wallet buttons), floating labels (QR، نقاط، كوبون، زيارة جديدة، إشعار تلقائي). AnimatedBackground: gradient mesh + grid + 3 glowing orbs.
3. **ProblemSection** — 3 glass cards + transformation line.
4. **HowItWorks** — 5 steps with Lucide icons, horizontal on desktop / vertical on mobile, connector line, scroll-reveal stagger.
5. **CardBuilderDemo** — interactive, two-column. Controls (logo upload mock, business type, card type, theme, offer text, generate) drive `WalletCardPreview` live via React state. 5 themes change gradient; 5 card types change preview content (coupon, points bar, stamps row, VIP membership, gift).
6. **BusinessUseCases** — 6 category cards with icon + benefit + tiny metric chip, hover-lift.
7. **DashboardPreview** — realistic SaaS dashboard mockup: sidebar nav, 4 metric cards, customer table, campaign card. Reveal on scroll.
8. **WalletFlow** — 6-node flow with animated connector lines (Instagram/QR/WhatsApp → Landing → Add to Wallet → Visit → Scan → Points). Disclaimer about notifications.
9. **FeatureGrid** — 12 features, icon + label, glass tiles.
10. **RegionalTrustSection** — Iraq/GCC positioning, abstract glowing region shapes (SVG, not real map).
11. **PricingSection** — 3 plans (البداية / النمو [popular] / الشركات), placeholder pricing, "اطلب عرض سعر" CTA.
12. **FinalCTA** — headline + two CTAs with subtle pulse glow.
13. **Footer** — logo, description, link columns, contact/social placeholders, Apple/Google Wallet trademark legal text.

---

## Components to create

```
src/components/walaa/
  Navbar.tsx
  HeroSection.tsx
  ProblemSection.tsx
  HowItWorks.tsx
  CardBuilderDemo.tsx
  WalletCardPreview.tsx
  BusinessUseCases.tsx
  DashboardPreview.tsx
  WalletFlow.tsx
  FeatureGrid.tsx
  RegionalTrustSection.tsx
  PricingSection.tsx
  FinalCTA.tsx
  Footer.tsx
  AnimatedBackground.tsx
  SectionHeader.tsx
  GlassCard.tsx
  CTAButton.tsx
src/lib/walaa-data.ts   // arrays for features, categories, pricing, steps, themes
```

---

## Animation plan (Framer Motion)

- Shared `fadeUp`, `staggerContainer` variants in `lib/motion.ts`.
- Hero text: stagger fade-up; phone: float loop (y ±8px, 4s); orbs: slow drift + opacity pulse.
- Section reveal: `whileInView` with `once: true`, `viewport: { amount: 0.25 }`.
- Card builder: `AnimatePresence` + `motion.div key={theme+type}` for smooth preview swaps.
- Use cases: hover `y: -6, scale: 1.02`.
- Wallet flow connectors: SVG path `pathLength` 0→1 on inView.
- Marquee for business types using `animate={{ x: [...] }}` infinite linear (respects RTL).
- CTA: subtle scale/glow pulse 2.5s loop.
- Respect `prefers-reduced-motion` via a helper in `motion.ts`.

---

## RTL & responsive

- `dir="rtl"` on `<html>` via `__root.tsx`.
- All Tailwind logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`) — no `pl/pr/ml/mr`.
- Breakpoints: mobile single-column; `md` two-column for builder/hero side art; `lg` full dashboard grid. Wallet card stays visible on mobile above the controls. No horizontal overflow (clip orbs with `overflow-hidden` on hero).
- Buttons full-width on mobile.

---

## Technical notes

- **Stack adaptation**: TanStack Start route file replaces Next App Router page. No SSR data needed. All client interactivity is pure React state.
- **Fonts**: added via `<link>` tags in `__root.tsx` `head.links`, plus `--font-arabic` token in `styles.css`, applied to `body`.
- **Logo asset**: registered via `lovable-assets create` → `src/assets/walaa-logo.png.asset.json`, imported in Navbar/Footer/Hero card.
- **Icons**: Lucide React only (Wallet, QrCode, Stamp, Crown, Gift, Store, Stethoscope, Scissors, Coffee, Dumbbell, Sparkles, BarChart3, Users, MapPin, Bell, ArrowLeft, Check, Star, etc.).
- **Mock state**: `useState` for business type, card type, theme, offer text, logo preview (object URL).
- **No backend**, no external API calls, all data from `lib/walaa-data.ts`.
- **SEO**: route `head()` sets Arabic title + description + og tags.
- Single H1 in hero; semantic `<section>` + `aria-label` per section.

---

## Acceptance checklist

- Page renders fully RTL, dark, no horizontal scroll on mobile.
- Card builder updates preview live across all 5 themes × 5 card types.
- All sections present in the listed order, animated on scroll.
- Apple Wallet / Google Wallet trademark disclaimer in footer.
- No claim of guaranteed push notifications.
- Build passes; no missing imports.

After implementation I'll deliver a GitHub-style changelog entry summarizing UI/UX features, Framer Motion usage, Tailwind RTL/responsive notes, and the component list.
