// Normalizes Supabase env values in case they were pasted as a full `.env`
// line (e.g. "NEXT_PUBLIC_SUPABASE_URL=https://...") or wrapped in quotes.
function clean(value: string | undefined, key: string): string {
  let v = (value ?? "").trim();
  if (v.startsWith(`${key}=`)) v = v.slice(key.length + 1).trim();
  v = v.replace(/^["']|["']$/g, "");
  return v;
}

// process.env.NEXT_PUBLIC_* must be referenced literally so Next.js inlines them.
export const SUPABASE_URL = clean(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  "NEXT_PUBLIC_SUPABASE_URL"
);

export const SUPABASE_ANON_KEY = clean(
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  "NEXT_PUBLIC_SUPABASE_ANON_KEY"
);
