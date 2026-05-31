import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment');
  process.exit(1);
}

const supabase = createClient(url, serviceKey);

async function run() {
  try {
    console.log('Connecting to Supabase...');
    const { data: buckets, error } = await supabase.storage.listBuckets();
    if (error) {
      console.error('Supabase storage error:', error.message || error);
      process.exit(1);
    }
    console.log('Buckets:');
    console.log(buckets);

    // Simple read from a small runtime table if exists (optional)
    try {
      const { data, error: qErr } = await supabase.from('vehicles').select('*').limit(1);
      if (qErr) {
        console.warn('Query warning (vehicles table may not exist):', qErr.message || qErr);
      } else {
        console.log('Sample vehicles row (if any):', data);
      }
    } catch (e) {
      // ignore
    }

    console.log('OK - Supabase connection successful');
    process.exit(0);
  } catch (err) {
    console.error('Unexpected error:', err);
    process.exit(1);
  }
}

run();
