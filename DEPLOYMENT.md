# MILAN PLATFORM — PRODUCTION DEPLOYMENT GUIDE

This document provides complete instructions for deploying the MILAN web application and its Supabase database infrastructure.

---

## 1. Database Deployment (Supabase & PostgreSQL)

### Step 1: Create Supabase Project
1. Log in to [https://supabase.com](https://supabase.com) and create a new project named `milan-prod`.
2. Choose your primary region (e.g., `ap-south-1` Mumbai for India).
3. Copy your project URL (`https://xyzcompany.supabase.co`) and Anon Public Key (`eyJhbGciOi...`).

### Step 2: Apply Database Migrations
1. In the Supabase Dashboard, navigate to **SQL Editor**.
2. Open `supabase/migrations/20260101000000_milan_core_schema.sql`.
3. Paste the contents into the SQL Editor and click **Run**.
4. Verify the following tables are created:
   - `users`, `profiles`, `profile_photos`, `relationship_modes`, `profile_preferences`, `personality_answers`, `profile_verifications`
   - `likes`, `passes`, `super_likes`, `matches`, `saved_profiles`
   - `conversations`, `conversation_members`, `messages`, `calls`
   - `posts`, `comments`, `post_likes`, `communities`, `events`, `event_participants`
   - `family_invitations`, `delegated_permissions`, `family_access_logs`
   - `subscription_plans`, `subscriptions`, `payments`
   - `notifications`, `admin_audit_logs`
5. Verify the automated mutual match trigger `trigger_mutual_match` is active on `public.likes`.

---

## 2. Web Deployment (Vercel / Netlify / Cloudflare Pages)

### Deploying on Vercel
1. Push your repository to GitHub or GitLab.
2. Go to [https://vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your `milan` repository.
4. Set Build Settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables:
   - `VITE_SUPABASE_URL`: Your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Key
   - `VITE_LIVEKIT_URL`: LiveKit WebRTC endpoint (e.g. `wss://your-org.livekit.cloud`)
   - `VITE_RAZORPAY_KEY_ID`: Razorpay Live Key ID (e.g. `rzp_live_...`)
   - `VITE_ENABLE_DEMO_MODE`: `false` for live production
6. Click **Deploy**.

---

## 3. Real-Time Voice & Video Calling Setup (LiveKit)

1. Create a project on [https://cloud.livekit.io](https://cloud.livekit.io).
2. Copy your WebSocket Server URL (`wss://milan-livekit.cloud`).
3. In your backend edge function or server, generate access tokens using the `livekit-server-sdk` with:
   - `video: true`
   - `roomJoin: true`
   - `room: roomId`
   - `identity: userId`
4. Set token lifetime to 15-30 minutes for security.

---

## 4. Payment Gateway Activation (Razorpay)

1. Sign up on [https://razorpay.com](https://razorpay.com) and complete Indian business KYC.
2. In the Razorpay Dashboard, generate API Keys (Key ID and Key Secret).
3. Set your webhook URL in Razorpay Dashboard: `https://your-domain.com/api/payment-webhook` with event `payment.captured`.
4. Add `VITE_RAZORPAY_KEY_ID` to production environment variables.
