export function resolveMigrationDatabaseUrl(env) {
  for (const name of [
    "DIRECT_URL",
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
  ]) {
    if (env[name]) return { url: env[name], source: name };
  }

  const host = env.PGHOST_UNPOOLED ?? env.POSTGRES_HOST_UNPOOLED;
  const user = env.PGUSER ?? env.POSTGRES_USER;
  const password = env.PGPASSWORD ?? env.POSTGRES_PASSWORD;
  const database = env.PGDATABASE ?? env.POSTGRES_DATABASE;
  if (host && user && password && database) {
    const url = new URL(`postgresql://${host}`);
    url.username = user;
    url.password = password;
    url.pathname = `/${encodeURIComponent(database)}`;
    url.searchParams.set("sslmode", "require");
    return { url: url.toString(), source: "Vercel Neon unpooled variables" };
  }

  if (env.VERCEL) return null;
  return env.DATABASE_URL
    ? { url: env.DATABASE_URL, source: "DATABASE_URL" }
    : null;
}
