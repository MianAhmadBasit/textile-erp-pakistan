"use server";

import { getSupabaseEnv } from "@/lib/supabase/env";

export async function getSetupStatus() {
  const { configured } = getSupabaseEnv();
  return {
    supabaseConfigured: configured,
    currency: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY ?? "PKR",
    timezone: process.env.NEXT_PUBLIC_DEFAULT_TIMEZONE ?? "Asia/Karachi",
  };
}
