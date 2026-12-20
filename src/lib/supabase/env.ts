export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const configured =
    Boolean(url) &&
    Boolean(anonKey) &&
    !url.includes("your-project") &&
    !anonKey.includes("your-anon");

  return { url, anonKey, configured };
}
