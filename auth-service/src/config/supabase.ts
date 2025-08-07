// src/config/supabase.ts
import dotenv from 'dotenv';
dotenv.config();    // ← loads .env into process.env

import { createClient, SupabaseClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error('Both SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env');
}

export const supabaseAdmin: SupabaseClient = createClient(url, key);
