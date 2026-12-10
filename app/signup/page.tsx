import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/validators/study";
import { sendAccountNotice } from "@/lib/account-notifications";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

async function googleSignup() {
  "use server";
  try {
    await signIn("google", { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) redirect("/signup?error=google");
    throw error;
  }
}

async function signup(formData: FormData) {
  "use server";

  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const passwordIsInvalid = parsed.error.issues.some(
      (issue) => issue.path[0] === "password",
    );
    const usernameIsInvalid = parsed.error.issues.some(
      (issue) => issue.path[0] === "username",
    );
    redirect(
      `/signup?error=${passwordIsInvalid ? "password" : usernameIsInvalid ? "username-format" : "invalid"}`,
    );
  }

  const username = parsed.data.username;
  const email = parsed.data.email.toLowerCase();
  let existingUser;
  try {
    existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { equals: email, mode: "insensitive" } },
          { username: { equals: username, mode: "insensitive" } },
        ],
      },
      select: { email: true, username: true },
    });
  } catch (error) {
    logSignupDatabaseError("lookup", error);
    redirect("/signup?error=unavailable");
  }
  if (existingUser) redirect("/signup?result=continue");

  const passwordHash = await hash(parsed.data.password, 12);
  try {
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
      await sendAccountNotice({
        event: "signup",
        name: user.name,
        email: user.email,
      });
    } catch (error) {
      console.warn("Account email notification failed", {
        reason: error instanceof Error ? error.name : "unknown",
      });
    }
  } catch (error) {
    // Database unique indexes are the final guard when signups race.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      redirect("/signup?result=continue");
    }
    logSignupDatabaseError("create", error);
    redirect("/signup?error=unavailable");
  }

  redirect("/signup?result=continue");
}

function logSignupDatabaseError(operation: string, error: unknown) {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String(error.code)
      : "unknown";
  console.error("Signup database operation failed", { operation, code });
}

export default async function Signup({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; result?: string }>;
}) {
  const { error, result } = await searchParams;
  const errorMessages: Record<string, string> = {
    taken: "That email or username is already in use. Please choose another.",
    "username-format": "Use 3–24 letters, numbers, or underscores for your username.",
    unavailable:
      "Account creation is temporarily unavailable. Please try again shortly.",
    password:
      "Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol.",
    google:
      "Google sign-in could not be completed. If you already have an account, try your existing sign-in method.",
  };
  const errorMessage = error
    ? errorMessages[error] ?? "Please check your details and try again."
    : null;
  const resultMessage = result === "continue"
    ? "If these details are new, your account is ready. If you already have an account, log in with it."
    : null;

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap className="text-brand" />
          examo.
        </Link>
        <h1 className="mt-8 text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-muted">
          Start building a study system that works for you.
        </p>
        {(errorMessage || resultMessage) && (
          <p
            role={errorMessage ? "alert" : "status"}
            className={`mt-4 rounded-xl p-3 text-sm ${errorMessage ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-800"}`}
          >
            {errorMessage || resultMessage}
          </p>
        )}
        <form action={signup} className="mt-7 space-y-4">
          <label className="block text-sm font-medium">
            Full name
            <input
              name="name"
              required
              minLength={2}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              placeholder="Your name"
            />
          </label>
          <label className="block text-sm font-medium">
            Username
            <input
              name="username"
              required
              minLength={3}
              maxLength={24}
              pattern="[A-Za-z0-9_]{3,24}"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              placeholder="e.g. hamza_05"
            />
            <span className="mt-2 block text-xs text-muted">
              3–24 characters: letters, numbers, or underscores. Usernames are not case-sensitive.
            </span>
          </label>
          <label className="block text-sm font-medium">
            Email
            <input
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              name="password"
              type="password"
              required
              minLength={12}
              maxLength={128}
              autoComplete="new-password"
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}"
              title="Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol."
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              placeholder="At least 12 characters"
            />
            <span className="mt-2 block text-xs text-muted">
              Use 12+ characters with uppercase and lowercase letters, a number, and a symbol.
            </span>
          </label>
          <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark">
            Create account
          </button>
        </form>
        {process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 bg-black/10" />
              <span>or</span>
              <span className="h-px flex-1 bg-black/10" />
            </div>
            <form action={googleSignup}>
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
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
