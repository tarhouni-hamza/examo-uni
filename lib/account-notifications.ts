type AccountEvent = "signup" | "login";

type AccountNotice = {
  event: AccountEvent;
  name: string | null;
  email: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

/** Sends a best-effort owner alert. Missing mail configuration never blocks auth. */
export async function sendAccountNotice({ event, name, email }: AccountNotice) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ACCOUNT_ALERT_EMAIL;

  if (!apiKey || !from || !to) {
    console.warn("Account email notification skipped: mail settings are incomplete.");
    return;
  }

  const action = event === "signup" ? "New account created" : "Account signed in";
  const safeName = name?.trim() || "Not provided";
  const safeEmail = email.trim();
  const occurredAt = new Date().toISOString();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Examo: ${action}`,
      text: `${action}\nName: ${safeName}\nEmail: ${safeEmail}\nTime (UTC): ${occurredAt}`,
      html: `<h2>${action}</h2><p><strong>Name:</strong> ${escapeHtml(safeName)}</p><p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p><p><strong>Time (UTC):</strong> ${occurredAt}</p>`,
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    console.warn("Account email notification failed", { status: response.status });
  }
}
