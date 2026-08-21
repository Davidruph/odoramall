# Supabase setup

1. Create a Supabase project, then run `schema.sql` in its SQL Editor.
2. Copy `.env.example` to `.env.local` and enter the project URL and publishable key from Supabase's Connect dialog.
3. In **Authentication → URL Configuration**, set the Site URL to your deployed ODORAMALL URL and add:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback`
4. In **Authentication → Email Templates → Confirm signup**, paste `confirm-signup-email.html`. Leave Confirm email enabled.
5. In **Authentication → Providers → Google**, enable Google and enter a Google OAuth Client ID and secret. In Google Cloud, add the Supabase callback URL shown on that provider page as an authorized redirect URI.

The signup link includes the intended destination: vendors land on `/vendor`, while shoppers land on `/account` after confirming their email.
