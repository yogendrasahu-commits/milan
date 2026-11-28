/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_LIVEKIT_URL?: string;
  readonly VITE_LIVEKIT_API_KEY?: string;
  readonly VITE_LIVEKIT_API_SECRET?: string;
  readonly VITE_RAZORPAY_KEY_ID?: string;
  readonly VITE_ENABLE_DEMO_MODE?: string;
  readonly VITE_DEFAULT_LANGUAGE?: string;
  readonly VITE_APP_NAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
