# Supabase and Paystack setup

The storefront uses Supabase Authentication, Postgres, and Edge Functions. Browser clients do not read or write order rows directly: Row Level Security denies `anon` and `authenticated` access, and validated Edge Functions use the server-only service role key. Paystack is verified server-side.

## 1. Create a Supabase project

1. Create a Supabase project and choose a region close to the store's customers. The project reference is the subdomain in its API URL.
2. In **Project Settings → API**, copy the Project URL and the publishable (or legacy anon) key into `SITE_CONFIG.supabase.url` and `SITE_CONFIG.supabase.anonKey` in `app.js`. These two values are public; never put the `service_role` key in the website.
3. In **Authentication → URL Configuration**, set the site URL to `https://darnjoel.github.io` and add `https://darnjoel.github.io/**` to the redirect URL allow list. Keep email confirmation enabled.
4. Configure Supabase Auth email delivery and sender settings before relying on account verification and password-reset emails.

## 2. Link the project and create the database schema

Install the Supabase CLI if needed, then run these commands from the project root in PowerShell:

```powershell
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

`supabase db push` applies the migration in `supabase/migrations`. It creates the `orders` table, rate-limit storage, and restricted database functions. The migration enables Row Level Security and grants browser roles no access to the order tables. Do not add public order read/write policies or expose the service-role key.

## 3. Configure and deploy Edge Functions

Create `supabase/.env.local` (this path is git-ignored) and add your Paystack **test** secret:

```dotenv
PAYSTACK_SECRET_KEY=sk_test_replace_with_your_test_secret
```

Do not paste a secret into chat, `app.js`, or a committed file. Upload it and deploy both functions:

```powershell
supabase secrets set --env-file supabase/.env.local
supabase functions deploy store-api
supabase functions deploy paystack-webhook
```

Supabase supplies its URL and server keys to Edge Functions. The Edge Functions also accept the storefront origin `https://darnjoel.github.io`; adjust the `STOREFRONT_ORIGIN` secret if the site moves. The Paystack return URL defaults to `https://darnjoel.github.io/Jewels-by-J/`.

## 4. Owner account and admin access

1. Publish the updated `index.html` and `app.js`.
2. Create an account with `mensahjerrilyn@gmail.com` using the storefront sign-up form and verify that email.
3. Sign in, open **Admin Portal**, and choose **Verify Owner Account**. The server grants the administrator role only to that verified owner address. The storefront refreshes the session before unlocking admin controls.
4. Never grant the admin role to ordinary customer accounts.

## 5. Paystack webhook and test checklist

Configure Paystack's webhook URL as:

```text
https://YOUR_PROJECT_REF.supabase.co/functions/v1/paystack-webhook
```

Use Paystack test mode and confirm:

- The server computes totals from the trusted catalog, not prices submitted by the browser.
- Orders stay pending until Paystack's server verification confirms reference, amount, GHS currency, customer email, and order metadata.
- Invalid webhook signatures are rejected; duplicate payment confirmations do not reprocess paid orders.
- Manual MoMo orders need admin confirmation, and Pay on Delivery remains limited to Greater Accra.
- Tracking requires both the order ID and the checkout phone number or email.
- Only the verified owner can list orders, change order status, or activate admin access.

Do not configure a live Paystack key until test-mode payments and the access controls pass.

## Data migration notes

Changing the application backend does not delete the old Firebase project or automatically copy any Firebase Authentication users or Firestore records. Existing Firebase orders must be exported and reviewed before importing them into Supabase. Customer accounts cannot keep working automatically; users may need to create new Supabase accounts or use an approved account-migration process. Keep the old Firebase project intact until any required data migration and verification are complete.

Product images remain static files in this repository; the storefront did not use Firebase Storage. Trusted order prices and item options are defined in [catalog.mjs](./supabase/functions/_shared/catalog.mjs) and should stay aligned with `INITIAL_PRODUCTS` in `app.js`.
