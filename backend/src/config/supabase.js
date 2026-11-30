const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

const isSupabaseConfigured = () =>
  Boolean(env.supabase.url && env.supabase.serviceRoleKey);

const supabase = isSupabaseConfigured()
  ? createClient(env.supabase.url, env.supabase.serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

module.exports = {
  supabase,
  isSupabaseConfigured,
  imageBucket: env.supabase.imageBucket,
  docBucket: env.supabase.docBucket,
};