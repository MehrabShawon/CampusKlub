// CampusKit BD configuration.
// Demo mode works with these placeholders left as-is.
// To go live, create a free Supabase project, then replace ONLY the two values below.
// Exact steps: supabase/README.md
window.CAMPUSKIT_CONFIG = {
  // Field 1 in Supabase: Project Settings -> API -> Project URL
  SUPABASE_URL: "PASTE_SUPABASE_PROJECT_URL_HERE",
  // Field 2 in Supabase: Project Settings -> API -> anon public key
  // This key is safe in a browser ONLY because row-level security is enabled.
  SUPABASE_ANON_KEY: "PASTE_SUPABASE_ANON_PUBLIC_KEY_HERE"
};
