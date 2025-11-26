// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jvkudvsurmzngklpwadt.supabase.co'  // ← এখানে তোর URL বসাবি
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2a3VkdnN1cm16bmdrbHB3YWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNDUxNzUsImV4cCI6MjA3OTYyMTE3NX0.2olHrg0-4jmeYrEZwcFhTaiJWHc-fP035nfZaBFF_u4'                // ← এখানে তোর anon key বসাবি

export const supabase = createClient(supabaseUrl, supabaseAnonKey)