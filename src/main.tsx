declare global {
  interface Window {
    __SUPABASE_ENV__?: {
      url?: string;
      anonKey?: string;
    };
    __initMultiplicateSupabase?: () => void;
  }
}

const env = (import.meta as unknown as {env?: Record<string, string | undefined>}).env ?? {};

window.__SUPABASE_ENV__ = {
  url: env.VITE_SUPABASE_URL || '',
  anonKey: env.VITE_SUPABASE_ANON_KEY || '',
};

if (typeof window.__initMultiplicateSupabase === 'function') {
  window.__initMultiplicateSupabase();
}

export {};
