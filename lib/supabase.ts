import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

// The only way to get a database client. Server code only.
//
// Clerk owns the session; Supabase never manages one. `accessToken` hands the
// signed-in user's Clerk session token to every request, so row-level policies
// can read its claims (`o.id` for the organization, `role: authenticated`).
// An anonymous client would look fine until the first policy exists, then
// return nothing.
//
// Create one per request: the token belongs to whoever is making that request.
export function createSupabaseClient() {
  return createClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      async accessToken() {
        return (await auth()).getToken();
      },
    },
  );
}
