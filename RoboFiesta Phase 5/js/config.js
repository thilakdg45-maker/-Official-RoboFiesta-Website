/*
 * Backend configuration.
 *
 * Leave both values empty to run in DEMO MODE: registrations are saved in the
 * visitor's browser and the organizer page shows this device's registrations.
 *
 * To store registrations in a real database:
 *   1. Create a free project at https://supabase.com
 *   2. Run supabase/schema.sql in the project's SQL Editor
 *   3. Paste the Project URL and the "anon public" key below
 *      (Project Settings > API). The anon key is designed to be public:
 *      Row Level Security in schema.sql only lets the public INSERT, and only
 *      signed-in organizers can READ. Never put the service_role key here.
 */
window.RF_CONFIG = {
  supabaseUrl: '',      // e.g. 'https://abcdefgh.supabase.co'
  supabaseAnonKey: ''   // e.g. 'eyJhbGciOi...'
};
