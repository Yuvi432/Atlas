// Every variable the app needs to boot. Checked once, when the server or build
// starts (next.config.ts imports this), so a missing value crashes on boot
// instead of surfacing as a confusing auth or network error later.
const REQUIRED = [
  "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
  "CLERK_SECRET_KEY",
  "NEXT_PUBLIC_CLERK_SIGN_IN_URL",
  "NEXT_PUBLIC_CLERK_SIGN_UP_URL",
  "NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL",
  "NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
] as const;

type EnvName = (typeof REQUIRED)[number];

function readEnv(): Record<EnvName, string> {
  const missing: string[] = [];
  const values = {} as Record<EnvName, string>;

  for (const name of REQUIRED) {
    const value = process.env[name]?.trim();
    if (!value) missing.push(name);
    else values[name] = value;
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing or blank environment variables (set them in .env.local):\n  ${missing.join("\n  ")}`,
    );
  }

  try {
    new URL(values.NEXT_PUBLIC_SUPABASE_URL);
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is not a valid URL.");
  }

  return values;
}

export const env = readEnv();
