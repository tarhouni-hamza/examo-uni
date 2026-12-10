import Link from "next/link";
import { signIn } from "@/auth";
import { GraduationCap } from "lucide-react";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
function loginDestination(formData: FormData) {
  return formData.get("callbackUrl") === "/admin" ? "/admin" : "/dashboard";
}
async function login(formData: FormData) {
  "use server";
  try {
    await signIn("credentials", {
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      redirectTo: loginDestination(formData),
    });
  } catch (error) {
    if (error instanceof AuthError) redirect("/login?error=credentials");
    throw error;
  }
}

async function googleLogin(formData: FormData) {
  "use server";
  try {
    await signIn("google", { redirectTo: loginDestination(formData) });
  } catch (error) {
    if (error instanceof AuthError) redirect("/login?error=google");
    throw error;
  }
}

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; existing?: string; error?: string; callbackUrl?: string }>;
}) {
  const { created, existing, error, callbackUrl } = await searchParams;
  const destination = callbackUrl === "/admin" ? "/admin" : "/dashboard";
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap className="text-brand" />
          examo.
        </Link>
        <h1 className="mt-8 text-2xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted">Pick up where you left off.</p>
        {created && (
          <p className="mt-4 rounded-xl bg-brand-soft p-3 text-sm text-brand-dark">
            Account created. You can now log in.
          </p>
        )}
        {existing && (
          <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-800">
            An account already exists for this email. Log in to continue.
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error === "credentials"
              ? "That email and password don’t match. Please try again."
              : error === "google"
                ? "Google sign-in could not be completed. If you already have an account, try your existing sign-in method."
              : "Sign in failed. Please try again."}
          </p>
        )}
        <form action={login} className="mt-7 space-y-4">
          <input type="hidden" name="callbackUrl" value={destination} />
          <label className="block text-sm font-medium">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={destination === "/admin" ? process.env.ADMIN_EMAIL ?? "" : ""}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Log in
          </button>
        </form>
        {process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 bg-black/10" />
              <span>or</span>
              <span className="h-px flex-1 bg-black/10" />
            </div>
            <form action={googleLogin}>
              <input type="hidden" name="callbackUrl" value={destination} />
              <button
                type="submit"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 font-semibold hover:bg-black/[0.03]"
              >
                Continue with Google
              </button>
            </form>
          </>
        )}
        <p className="mt-6 text-center text-sm text-muted">
          New to Examo?{" "}
          <Link href="/signup" className="font-semibold text-brand">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
