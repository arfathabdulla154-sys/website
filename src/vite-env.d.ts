/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_GTM_ID?: string;
  readonly VITE_GA4_MEASUREMENT_ID?: string;
  readonly VITE_GSC_VERIFICATION?: string;
  readonly VITE_GOOGLE_ADS_ID?: string;
  readonly VITE_GOOGLE_ADS_PURCHASE_LABEL?: string;
  readonly VITE_GOOGLE_ADS_LEAD_LABEL?: string;
  readonly VITE_GOOGLE_ADS_PHONE_LABEL?: string;
  readonly VITE_TURNSTILE_SITE_KEY?: string;
  readonly VITE_RAZORPAY_KEY_ID?: string;
  readonly VITE_ENABLE_COD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
