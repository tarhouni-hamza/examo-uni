import Link from "next/link";
export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/" className="font-bold">
        ← examo.
      </Link>
      <h1 className="mt-10 text-3xl font-semibold">Privacy policy</h1>
      <p className="mt-2 text-sm text-muted">
        Last updated: December 7, 2026 · Draft policy for the MVP
      </p>
      <div className="prose prose-sm mt-8 max-w-none">
        <h2>Information we process</h2>
        <p>
          Examo processes account details, study preferences, subjects,
          questions, study activity and files that you choose to upload. Do not
          upload documents containing sensitive personal information unless you
          have a clear reason and understand how they will be used.
        </p>
        <h2>Account activity alerts</h2>
        <p>
          Email/password registration sends a six-digit email confirmation code
          through Resend before the account is created. The code expires after
          10 minutes and is stored as a keyed hash while pending. When owner
          email alerts are configured, Examo also sends the account holder&apos;s
          name, email address, event type (new account or successful sign-in)
          and event time to the service operator&apos;s alert inbox using Resend.
          Login alerts are sent only after a successful sign-in.
        </p>
        <p>
          Google registration uses Google&apos;s email verification. Password
          registration requires the email delivery service to be configured.
        </p>
        <h2>Your study materials</h2>
        <p>
          Uploaded materials are intended to support your personal study
          workspace. This MVP does not provide public sharing by default.
          Storage access controls and retention workflows must be configured
          before production launch.
        </p>
        <h2>Optional AI processing</h2>
        <p>
          AI features are optional. If enabled in a future deployment, selected
          text may be sent to the configured AI provider to generate learning
          aids. Users must be informed and asked for consent before this
          processing is enabled. Never send sensitive personal data without
          explicit consent.
        </p>
        <h2>Security and retention</h2>
        <p>
          We use account authentication and ownership checks in supported areas.
          No internet service can guarantee absolute security. Data export,
          account deletion, file retention and a complete privacy request
          workflow remain production launch requirements.
        </p>
        <h2>Your choices</h2>
        <p>
          Contact the service operator to request access, correction or
          deletion. This draft must be reviewed and adapted to the actual
          operator, hosting region, subprocessors and applicable Tunisian and
          international law before public launch.
        </p>
      </div>
    </main>
  );
}
