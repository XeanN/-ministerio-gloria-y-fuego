/**
 * One-time script to create the first admin user directly in the DB.
 * Run with: node --env-file=.env.local scripts/seed-admin.mjs
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-admin.mjs <email> <password> <name>
 *
 * Example:
 *   node --env-file=.env.local scripts/seed-admin.mjs admin@ministerio.com MiClave123 "Angel Ponce"
 */

import { createHash, scrypt, randomBytes } from "node:crypto";
import { promisify } from "node:util";
import { neon } from "@neondatabase/serverless";

const scryptAsync = promisify(scrypt);

const [, , email, password, name] = process.argv;

if (!email || !password || !name) {
  console.error(
    "Usage: node --env-file=.env.local scripts/seed-admin.mjs <email> <password> <name>"
  );
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL not found in environment.");
  process.exit(1);
}

// Replicates @better-auth/utils/password hashPassword (scrypt, same params as BA v1)
async function hashPassword(plain) {
  const salt = randomBytes(16).toString("hex");
  const N = 16384, r = 16, p = 1;
  const derived = await scryptAsync(plain, salt, 64, {
    N,
    r,
    p,
    maxmem: 128 * N * r * 2,
  });
  return `${salt}:${derived.toString("hex")}`;
}

const sql = neon(process.env.DATABASE_URL);

const userId = crypto.randomUUID();
const accountId = crypto.randomUUID();
const hashed = await hashPassword(password);
const now = new Date().toISOString();

console.log(`Creating admin user: ${email}`);

try {
  await sql`
    INSERT INTO "user" (id, name, email, email_verified, role, banned, created_at, updated_at)
    VALUES (${userId}, ${name}, ${email}, true, 'admin', false, ${now}, ${now})
  `;

  await sql`
    INSERT INTO account (id, account_id, provider_id, user_id, password, created_at, updated_at)
    VALUES (${accountId}, ${userId}, 'credential', ${userId}, ${hashed}, ${now}, ${now})
  `;

  console.log(`✓ Admin created successfully.`);
  console.log(`  ID:    ${userId}`);
  console.log(`  Email: ${email}`);
  console.log(`  Role:  admin`);
} catch (err) {
  console.error("Error inserting admin:", err.message);
  process.exit(1);
}
