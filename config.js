// Campus Klub configuration.
// Live server is baked in (v2.0.1): users only create an account,
// create a club or join with a code. No URL/key pasting needed.
// The anon key is safe in the app ONLY because row-level security
// is enabled on every table it can reach.
// Settings -> Live sync can still override these values.
window.CAMPUSKIT_CONFIG = {
  SUPABASE_URL: "https://njdloejqsidxerkkmirz.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qZGxvZWpxc2lkeGVya2ttaXJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MzQ1NDUsImV4cCI6MjExMzUxMDU0NX0.rISFRqDsxN3nI9HbHepyM1S4Q-OOasVnsYO_RpstrHY"
};
