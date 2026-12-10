const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

/** The private admin area is restricted to the configured owner email. */
export function isAdminEmail(email: string | null | undefined) {
  return Boolean(adminEmail && email?.trim().toLowerCase() === adminEmail);
}
