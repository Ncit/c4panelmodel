import type { SupabaseClient, User } from '@supabase/supabase-js';

declare global {
  namespace App {
    interface Locals {
      /** Supabase client instance for this request */
      supabase: SupabaseClient;
      /** Authenticated user profile (merged Supabase auth + DB record) */
      user: {
        id: string;
        email: string;
        name: string | null;
        avatarUrl: string | null;
        emailVerified: Date | null;
        theme: string;
      } | null;
      requestId: string;
    }
    // interface Error {}
    // interface PageData {}
    // interface Platform {}
  }
}

export {};
