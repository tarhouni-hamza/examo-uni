import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveMigrationDatabaseUrl } from "./direct-database-url.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const connection = resolveMigrationDatabaseUrl(process.env);
if (!connection) {
  console.error(
    "A direct PostgreSQL URL is required to deploy Prisma migrations.",
  );
  process.exit(1);
}

console.log(`Applying Prisma migrations with ${connection.source}.`);
const result = spawnSync(
  process.execPath,
  [resolve(root, "node_modules/prisma/build/index.js"), "migrate", "deploy"],
  {
    cwd: root,
    env: { ...process.env, DATABASE_URL: connection.url },
    stdio: "inherit",
  },
);

if (result.error) {
  console.error("Could not start Prisma migrate deploy.");
  process.exit(1);
}
process.exit(result.status ?? 1);
