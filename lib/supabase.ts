
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://spdojqfwrsnsmgvkwxjb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwZG9qcWZ3cnNuc21ndmt3eGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyMTg2MjMsImV4cCI6MjA4MDc5NDYyM30.dMeENnV9bIm7_nk3doyWDHgY62GlXYBEhSFCcfppcsY';

export const supabase = createClient(supabaseUrl, supabaseKey);
