const isLocal = (url?: string) =>
  !!url && /\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(url);

const onVercel = !!process.env.VERCEL;

// next-auth builds every redirect (checkout, profile, sign in, sign out) from
// these variables. If a localhost value copied from .env ends up on Vercel,
// visitors are sent to their own computer, so ignore it there. Without them,
// next-auth uses the domain of the incoming request.
if (onVercel) {
  if (isLocal(process.env.AUTH_URL)) delete process.env.AUTH_URL;
  if (isLocal(process.env.NEXTAUTH_URL)) delete process.env.NEXTAUTH_URL;
}

export {};
