# Mizaj Perfume

A fragrance storefront built with Next.js App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, and GSAP. The homepage is a shopping and brand-discovery destination; `/experience` is a separate, image-led fragrance campaign.

The Atelier design system uses an ivory, porcelain, graphite, forest, sage, stone, taupe, and brass palette, with Cormorant Garamond display typography and Manrope interface typography.

## Run locally

```bash
npm ci
npm run dev
```

Use `npm run build` to create a production build and `npm start` to serve it.

The live product catalogue is read from Supabase; the former demonstration data in `src/data/products.ts` remains for features not yet connected. Local product and editorial imagery is served from `public/img/`. Concept imagery may not depict final packaging. No video assets are included.

The experience page uses GSAP and ScrollTrigger for restrained reveals and parallax. Native browser scrolling is retained; Lenis is not needed for this implementation.

The storefront includes fragrance discovery, product and family pages, a journal, notes guide, and FAQ. Live catalogue prices come from Supabase; fallback imagery is conceptual.

Customer email/password sign-in, registration, password recovery, profile management, and wishlist synchronization use Supabase Auth and the existing account tables. The account portal presents order history and address-book sections as unavailable until their schemas and RLS policies are represented in the application; it does not invent records or write to unverified tables. Checkout, contact, and newsletter forms remain demonstrations only; they do not submit or store customer data, place orders, or process payments.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` using the project's public URL and publishable/anon key. Never use a service-role key. Set `NEXT_PUBLIC_SITE_URL` to the canonical deployment origin (for example, `https://your-domain.example`); it is used for sitemap metadata and authentication email callbacks. Add `${NEXT_PUBLIC_SITE_URL}/auth/callback` to Supabase Auth's allowed redirect URLs (and `http://localhost:3000/auth/callback` for local development). Email confirmation and password reset must be enabled/configured in Supabase Auth for their corresponding email flows. Without `NEXT_PUBLIC_SITE_URL`, production sign-up and password-reset email requests are safely blocked.
