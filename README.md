# FlockCalc

Free calculators for backyard chickens, quail and ducks — coop/cage sizes, how many hens you need, and cost per egg.

Next.js 15 (App Router) + TypeScript, statically generated, no backend. Design language: super.cx-style — off-white background, deep indigo #1D1440 panels, violet #7C3AED, green #4BE07F pill CTAs, floating pill nav; fonts Sora (display) + Inter (body). 14 calculators + home + about (16 routes).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploy

Deployed on Vercel (project `flockcalc`, direct-upload deploys — never pass teamId; upload names are `src/<path>`; create_deployment needs projectSettings {rootDirectory: 'src', framework: 'nextjs'}). Production: https://flockcalc.site (also https://flockcalc-red.vercel.app). Google Search Console domain property verified, sitemap submitted.

## Rename the brand

Edit `src/lib/site.ts` (name, domain, url, contact email) and the `name` field in `package.json`. Everything else — metadata, canonicals, sitemap, robots, JSON-LD, header, footer — reads from that one file.
