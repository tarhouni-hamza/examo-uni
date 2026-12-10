import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/validators/study";
import {
  sendAccountNotice,
  sendSignupVerificationCode,
} from "@/lib/account-notifications";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

const CODE_TTL_MS = 10 * 60 * 1000;
const SEND_COOLDOWN_MS = 60 * 1000;
const SEND_WINDOW_MS = 60 * 60 * 1000;
const MAX_SENDS_PER_HOUR = 3;
const MAX_CODE_ATTEMPTS = 5;

function digestCode(email: string, code: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not configured");
  return createHmac("sha256", secret)
    .update(`${email}:${code}`)
    .digest("hex");
}

function matchesCode(expected: string, actual: string) {
  const expectedBytes = Buffer.from(expected, "hex");
  const actualBytes = Buffer.from(actual, "hex");
  return (
    expectedBytes.length === actualBytes.length &&
    timingSafeEqual(expectedBytes, actualBytes)
  );
}

function verificationUrl(email: string, values: { error?: string; result?: string } = {}) {
  const query = new URLSearchParams({ step: "verify", email, ...values });
  return `/signup?${query.toString()}`;
}

function newCode() {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

async function sendGoogleSignup() {
  "use server";
  try {
    await signIn("google", { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) redirect("/signup?error=google");
    throw error;
  }
}

async function requestSignupCode(formData: FormData) {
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
  const now = new Date();

  try {
    const existingEmail = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
      select: { id: true },
    });
    if (existingEmail) redirect("/signup?result=continue");
    const existingUsername = await prisma.user.findFirst({
      where: { username: { equals: username, mode: "insensitive" } },
      select: { id: true },
    });
    if (existingUsername) redirect("/signup?error=username-taken");

    const pending = await prisma.signupVerification.findUnique({ where: { email } });
    if (pending && now.getTime() - pending.lastSentAt.getTime() < SEND_COOLDOWN_MS) {
      redirect(verificationUrl(email, { result: "code-sent" }));
    }

    const windowExpired = !pending || now.getTime() - pending.sendWindowStartedAt.getTime() >= SEND_WINDOW_MS;
    if (pending && !windowExpired && pending.sendCount >= MAX_SENDS_PER_HOUR) {
      redirect(verificationUrl(email, { error: "send-limit" }));
    }

    const code = newCode();
    const passwordHash = await hash(parsed.data.password, 12);
    await prisma.signupVerification.upsert({
      where: { email },
      create: {
        email,
        name: parsed.data.name,
        username,
        passwordHash,
        codeHash: digestCode(email, code),
        expiresAt: new Date(now.getTime() + CODE_TTL_MS),
        lastSentAt: now,
        sendWindowStartedAt: now,
        sendCount: 1,
      },
      update: {
        name: parsed.data.name,
        username,
        passwordHash,
        codeHash: digestCode(email, code),
        attempts: 0,
        expiresAt: new Date(now.getTime() + CODE_TTL_MS),
        lastSentAt: now,
        sendWindowStartedAt: windowExpired ? now : pending.sendWindowStartedAt,
        sendCount: windowExpired ? 1 : { increment: 1 },
      },
    });
    await sendSignupVerificationCode({ email, code });
    redirect(verificationUrl(email, { result: "code-sent" }));
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error("Signup verification request failed", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    redirect("/signup?error=email-unavailable");
  }
}

async function resendSignupCode(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/signup?error=invalid");
  const now = new Date();
  try {
    const pending = await prisma.signupVerification.findUnique({ where: { email } });
    if (!pending) redirect("/signup?error=verification-expired");
    if (now.getTime() - pending.lastSentAt.getTime() < SEND_COOLDOWN_MS) {
      redirect(verificationUrl(email, { error: "wait-before-resend" }));
    }
    const windowExpired = now.getTime() - pending.sendWindowStartedAt.getTime() >= SEND_WINDOW_MS;
    if (!windowExpired && pending.sendCount >= MAX_SENDS_PER_HOUR) {
      redirect(verificationUrl(email, { error: "send-limit" }));
    }
    const code = newCode();
    await prisma.signupVerification.update({
      where: { id: pending.id },
      data: {
        codeHash: digestCode(email, code),
        attempts: 0,
        expiresAt: new Date(now.getTime() + CODE_TTL_MS),
        lastSentAt: now,
        sendWindowStartedAt: windowExpired ? now : pending.sendWindowStartedAt,
        sendCount: windowExpired ? 1 : { increment: 1 },
      },
    });
    await sendSignupVerificationCode({ email, code });
    redirect(verificationUrl(email, { result: "code-sent" }));
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error("Signup verification resend failed", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    redirect(verificationUrl(email, { error: "email-unavailable" }));
  }
}

async function confirmSignupCode(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const code = String(formData.get("code") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{6}$/.test(code)) {
    redirect(verificationUrl(email, { error: "invalid-code" }));
  }

  try {
    const pending = await prisma.signupVerification.findUnique({ where: { email } });
    if (!pending || pending.expiresAt <= new Date()) {
      redirect(verificationUrl(email, { error: "verification-expired" }));
    }
    if (pending.attempts >= MAX_CODE_ATTEMPTS) {
      redirect(verificationUrl(email, { error: "code-locked" }));
    }
    if (!matchesCode(pending.codeHash, digestCode(email, code))) {
      await prisma.signupVerification.updateMany({
        where: { id: pending.id, attempts: { lt: MAX_CODE_ATTEMPTS } },
        data: { attempts: { increment: 1 } },
      });
      redirect(verificationUrl(email, { error: "invalid-code" }));
    }

    const user = await prisma.$transaction(async (tx) => {
      const latest = await tx.signupVerification.findUnique({ where: { id: pending.id } });
      if (!latest || latest.expiresAt <= new Date() || latest.attempts >= MAX_CODE_ATTEMPTS) {
        throw new Error("Verification code expired or locked");
      }
      const created = await tx.user.create({
        data: {
          name: latest.name,
          username: latest.username,
          email: latest.email,
          emailVerified: new Date(),
          passwordHash: latest.passwordHash,
          profile: { create: { language: "ar", dailyStudyMinutes: 120 } },
        },
      });
      await tx.signupVerification.delete({ where: { id: latest.id } });
      return created;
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
    if (isPrismaUniqueError(error)) redirect("/signup?result=continue");
    console.error("Signup code confirmation failed", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    redirect(verificationUrl(email, { error: "unavailable" }));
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
  searchParams: Promise<{ error?: string; result?: string; step?: string; email?: string }>;
}) {
  const { error, result, step, email = "" } = await searchParams;
  const verifying = step === "verify";
  const errorMessages: Record<string, string> = {
    "username-format": "Use 3–24 letters, numbers, or underscores for your username.",
    "username-taken": "That username is already in use. Please choose another.",
    unavailable: "Account creation is temporarily unavailable. Please try again shortly.",
    password: "Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol.",
    google: "Google sign-in could not be completed. If you already have an account, try your existing sign-in method.",
    "email-unavailable": "We could not send a verification code. Check the email setup or try again shortly.",
    "invalid-code": "That code is not correct. Check the email and try again.",
    "verification-expired": "That code expired. Request a new code to continue.",
    "code-locked": "Too many incorrect codes. Request a new code to continue.",
    "send-limit": "You have requested several codes. Please wait an hour before trying again.",
    "wait-before-resend": "Please wait a minute before requesting another code.",
  };
  const errorMessage = error ? errorMessages[error] ?? "Please check your details and try again." : null;
  const resultMessage = result === "continue"
    ? "Your email is confirmed. If your account is new, it is ready; otherwise, log in with your existing account."
    : result === "code-sent"
      ? "We sent a six-digit confirmation code. It expires in 10 minutes."
      : null;

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap className="text-brand" /> examo.
        </Link>
        <h1 className="mt-8 text-2xl font-semibold">{verifying ? "Confirm your email" : "Create your account"}</h1>
        <p className="mt-2 text-sm text-muted">
          {verifying ? `Enter the six-digit code sent to ${email}.` : "Start building a study system that works for you."}
        </p>
        {(errorMessage || resultMessage) && (
          <p role={errorMessage ? "alert" : "status"} className={`mt-4 rounded-xl p-3 text-sm ${errorMessage ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-800"}`}>
            {errorMessage || resultMessage}
          </p>
        )}
        {verifying ? (
          <>
            <form action={confirmSignupCode} className="mt-7 space-y-4">
              <input type="hidden" name="email" value={email} />
              <label className="block text-sm font-medium">
                Confirmation code
                <input name="code" required inputMode="numeric" pattern="[0-9]{6}" minLength={6} maxLength={6} autoComplete="one-time-code" autoFocus className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 text-center text-2xl tracking-[.35em]" placeholder="000000" />
              </label>
              <p className="text-xs text-muted">For your security, the code expires in 10 minutes and allows up to 5 attempts.</p>
              <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark">Confirm email and create account</button>
            </form>
            <form action={resendSignupCode} className="mt-3">
              <input type="hidden" name="email" value={email} />
              <button className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold hover:bg-black/[0.03]">Resend code</button>
            </form>
          </>
        ) : (
          <form action={requestSignupCode} className="mt-7 space-y-4">
            <label className="block text-sm font-medium">Full name<input name="name" required minLength={2} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="Your name" /></label>
            <label className="block text-sm font-medium">Username<input name="username" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" autoComplete="username" autoCapitalize="none" spellCheck={false} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="e.g. hamza_05" /><span className="mt-2 block text-xs text-muted">3–24 characters: letters, numbers, or underscores. Usernames are not case-sensitive.</span></label>
            <label className="block text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="you@example.com" /></label>
            <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}" title="Use at least 12 characters with uppercase and lowercase letters, a number, and a symbol." className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3" placeholder="At least 12 characters" /><span className="mt-2 block text-xs text-muted">Use 12+ characters with uppercase and lowercase letters, a number, and a symbol.</span></label>
            <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark">Send confirmation code</button>
          </form>
        )}
        {!verifying && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-black/10" /><span>or</span><span className="h-px flex-1 bg-black/10" /></div>
            <form action={sendGoogleSignup}><button type="submit" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 font-semibold hover:bg-black/[0.03]">Continue with Google</button></form>
            <p className="mt-2 text-center text-xs text-muted">Google confirms your email through your Google account.</p>
          </>
        )}
        <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-brand">Log in</Link></p>
      </div>
    </main>
  );
}
