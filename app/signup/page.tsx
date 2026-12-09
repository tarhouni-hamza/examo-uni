import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/validators/study";
import { sendAccountNotice } from "@/lib/account-notifications";

async function signup(formData: FormData) {
  "use server";

  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/signup?error=invalid");

  const email = parsed.data.email.toLowerCase();
  let existingUser;
  try {
    existingUser = await prisma.user.findUnique({ where: { email } });
  } catch (error) {
    logSignupDatabaseError("lookup", error);
    redirect("/signup?error=unavailable");
  }
  if (existingUser) redirect("/signup?error=exists");

  const passwordHash = await hash(parsed.data.password, 12);
  try {
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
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
    // The unique email constraint is the final guard when two signups race.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      redirect("/signup?error=exists");
    }
    logSignupDatabaseError("create", error);
    redirect("/signup?error=unavailable");
  }

  redirect("/login?created=1");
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
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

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
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error === "exists"
              ? "An account with this email already exists."
              : error === "unavailable"
                ? "Account creation is temporarily unavailable. Please try again shortly."
                : "Please check your details and try again."}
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
              minLength={10}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              placeholder="At least 10 characters"
            />
          </label>
          <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark">
            Create account
          </button>
        </form>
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
