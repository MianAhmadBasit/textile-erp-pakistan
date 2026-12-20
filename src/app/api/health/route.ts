import { NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/supabase/env";

export async function GET() {
  const { configured } = getSupabaseEnv();
  return NextResponse.json({
    ok: true,
    service: "textile-erp",
    supabaseConfigured: configured,
    timezone: process.env.NEXT_PUBLIC_DEFAULT_TIMEZONE ?? "Asia/Karachi",
    currency: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY ?? "PKR",
  });
}
