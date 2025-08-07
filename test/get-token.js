// get-token.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://mdzzhkkuxzfgsjzdmnws.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1kenpoa2t1eHpmZ3NqemRtbndzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MzA5Mzc0MCwiZXhwIjoyMDY4NjY5NzQwfQ.-RvoS8mhsmcD5GO1sPRojseiXlDcFGR6BGgtGfWaqaU'
);

async function run() {
  // 1) sign up (only once; ignore errors if already exists)
  await supabase.auth.signUp({
    email: 'qa@example.com',
    password: 'Test1234!'
  });

  // 2) sign in
  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'qa@example.com',
    password: 'Test1234!'
  });
  if (error) throw error;
  console.log('ACCESS_TOKEN=', data.session.access_token);
}
run();
