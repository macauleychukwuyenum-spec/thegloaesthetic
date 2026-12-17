# The Glow Aesthetics

Responsive React, TypeScript and Vite site for The Glow Aesthetics in Umuahia. The supplied brand images are in `public/assets`; add future hero images by adding their public URL to `src/data.ts`'s `heroes` array. The service list and prices are centralized in the same data file.

## Run locally

1. Install Node.js, then run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_PAYSTACK_PUBLIC_KEY` and `PAYSTACK_SECRET_KEY` for payments. The secret is only read by the serverless API.
4. Run `npm run dev`.

Deploy on Vercel (or a compatible platform supporting the `api/` functions). Set both environment variables in the deployment settings. For a frontend-only preview, leave the keys empty; the booking form will explain that online payment is not configured. Paystack initializes transactions server-side using server-validated service prices and verifies returned references server-side. The app has no database: it does not persist appointment records. A successful payment still requires direct booking confirmation from the business.

Social usernames are shown as supplied; no placeholder links are presented as working social profiles. Replace with confirmed URLs when provided.
