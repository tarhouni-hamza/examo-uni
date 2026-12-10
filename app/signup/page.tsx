import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/validators/study";
import {
  sendAccountNotice,
} from "@/lib/account-notifications";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

async function sendGoogleSignup() {
  "use server";
  try {
    await signIn("google", { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) redirect("/signup?error=google");
    throw error;
  }
}

async function createEmailAccount(formData: FormData) {
  "use server";
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const passwordIsInvalid = parsed.error.issues.some((issue) => issue.path[0] === "password");
    const usernameIsInvalid = parsed.error.issues.some((issue) => issue.path[0] === "username");
    redirect(`/signup?error=${passwordIsInvalid ? "password" : usernameIsInvalid ? "username-format" : "invalid"}`);
  }

  const email = parsed.data.email.toLowerCase();
  const username = parsed.data.username.toLowerCase();
  try {
    const existingEmail = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
      select: { id: true },
    });
    if (existingEmail) redirect("/login?existing=1");
    if (email === process.env.ADMIN_EMAIL?.trim().toLowerCase()) {
      redirect("/signup?error=admin-google-only");
    }
    const existingUsername = await prisma.user.findFirst({
      where: { username: { equals: username, mode: "insensitive" } },
      select: { id: true },
    });
    if (existingUsername) redirect("/signup?error=username-taken");

    const passwordHash = await hash(parsed.data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        username,
        email,
        passwordHash,
        profile: { create: { language: "ar", dailyStudyMinutes: 120 } },
      },
    });
    try {
      await sendAccountNotice({ event: "signup", name: user.name, email: user.email });
    } catch (error) {
      console.warn("Account email notification failed", {
        reason: error instanceof Error ? error.name : "unknown",
      });
    }
    redirect("/signup?result=continue");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    if (isPrismaUniqueError(error)) redirect("/signup?error=account-taken");
    console.error("Email signup failed", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    redirect("/signup?error=unavailable");
  }
}

function isPrismaUniqueError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

function isRedirectError(error: unknown) {
  return typeof error === "object" && error !== null && "digest" in error &&
    typeof error.digest === "string" && error.digest.startsWith("NEXT_REDIRECT");
}

export default async function Signup({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; result?: string }>;
}) {
  const { error, result } = await searchParams;
  const errorMessages: Record<string, string> = {
    "username-format": "Use 3–24 letters, numbers, or underscores for your username.",
    "username-taken": "That username is already in use. Please choose another.",
    unavailable: "Account creation is temporarily unavailable. Please try again shortly.",
    "account-taken": "That email or username is already in use. Please log in or choose another.",
    password: "Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol.",
    google: "Google sign-in could not be completed. If you already have an account, try your existing sign-in method.",
    "admin-google-only": "The owner email cannot be registered with a password here. Sign in with the configured Google account.",
  };
  const errorMessage = error ? errorMessages[error] ?? "Please check your details and try again." : null;
  const resultMessage = result === "continue"
    ? "Your account is ready. Log in with your email and password, or continue with Google."
    : null;

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap className="text-brand" /> examo.
        </Link>
        <h1 className="mt-8 text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-muted">
          Start building a study system that works for you.
        </p>
        {(errorMessage || resultMessage) && (
          <p role={errorMessage ? "alert" : "status"} className={`mt-4 rounded-xl p-3 text-sm ${errorMessage ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-800"}`}>
            {errorMessage || resultMessage}
          </p>
        )}
          <form action={createEmailAccount} className="mt-7 space-y-4">
            <label className="block text-sm font-medium">Full name<input name="name" required minLength={2} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="Your name" /></label>
            <label className="block text-sm font-medium">Username<input name="username" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" autoComplete="username" autoCapitalize="none" spellCheck={false} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="e.g. hamza_05" /><span className="mt-2 block text-xs text-muted">3–24 characters: letters, numbers, or underscores. Usernames are not case-sensitive.</span></label>
            <label className="block text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="you@example.com" /></label>
            <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}" title="Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol." className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="At least 12 characters" /><span className="mt-2 block text-xs text-muted">Use 12+ characters with uppercase and lowercase letters, a number, and a symbol.</span></label>
            <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark">Create account</button>
          </form>
        {process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-black/10" /><span>or</span><span className="h-px flex-1 bg-black/10" /></div>
            <form action={sendGoogleSignup}><button type="submit" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 font-semibold hover:bg-black/[0.03]">Continue with Google</button></form>
          </>
        )}
        <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-brand">Log in</Link></p>
      </div>
    </main>
  );
}
