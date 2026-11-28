/** Who may sign in and which paths need a session. Pure functions, shared by auth.ts and proxy.ts. */

const HOME = "/queue";

const normalize = (email: string | null | undefined) => (email ?? "").trim().toLowerCase();

/** The addresses allowed in: ALLOWED_EMAIL holds one, or several separated by commas, semicolons or spaces. */
export function allowedEmails(allowedEmail: string | null | undefined): string[] {
  return (allowedEmail ?? "")
    .split(/[\s,;]+/)
    .map(normalize)
    .filter(Boolean);
}

export function isAllowedEmail(email: string | null | undefined, allowedEmail: string | null | undefined): boolean {
  const address = normalize(email);
  return address !== "" && allowedEmails(allowedEmail).includes(address);
}

type SignInAttempt = {
  provider: string | undefined;
  email: string | null | undefined;
  emailVerified: boolean | null | undefined;
};

/** Only a verified Google account on the allowed list gets in; an unset ALLOWED_EMAIL lets nobody in. */
export function canSignIn(attempt: SignInAttempt, allowedEmail: string | null | undefined): boolean {
  return attempt.provider === "google" && attempt.emailVerified === true && isAllowedEmail(attempt.email, allowedEmail);
}

export function isPublicPath(pathname: string): boolean {
  return (
    pathname === "/login" ||
    pathname === "/demo" ||
    pathname.startsWith("/demo/") ||
    pathname === "/api/auth" ||
    pathname.startsWith("/api/auth/")
  );
}

/** A same-site path to return to after sign-in; anything else goes to the queue. */
export function safeCallbackUrl(url: string | null | undefined): string {
  if (!url || !url.startsWith("/") || url.startsWith("//") || url.startsWith("/\\")) return HOME;
  if (url === "/login" || url.startsWith("/login?")) return HOME;
  return url;
}

export function loginRedirectPath(pathWithSearch: string): string {
  return pathWithSearch === "/" ? "/login" : `/login?callbackUrl=${encodeURIComponent(pathWithSearch)}`;
}

/** What to show on the sign-in page for an Auth.js error code (`?error=`). */
export function signInErrorMessage(code: string | null | undefined): string | null {
  if (!code) return null;
  if (code === "AccessDenied")
    return "That Google account isn't on the allowed list for this CRM. Ask the owner to add it, or use another account.";
  if (code === "Configuration") {
    return "Google sign-in isn't set up yet. Check AUTH_SECRET, AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET in .env.local.";
  }
  return "Sign-in didn't finish. Please try again.";
}
