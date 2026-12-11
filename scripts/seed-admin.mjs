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

import { neon } from "@neondatabase/serverless";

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

// PBKDF2 via Web Crypto API — same as src/lib/auth/index.ts
const ITERATIONS = 100_000;
const KEY_LEN = 32;
async function hashPassword(plain) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(plain), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, KEY_LEN * 8);
  const toHex = (b) => Array.from(b).map(x => x.toString(16).padStart(2, "0")).join("");
  return `${toHex(salt)}:${toHex(new Uint8Array(bits))}`;
}

const sql = neon(process.env.DATABASE_URL);

const userId = crypto.randomUUID();
const accountId = crypto.randomUUID();
const hashed = await hashPassword(password);
const now = new Date().toISOString();

console.log(`Creating admin user: ${email}`);

try {
  // Remove existing user/account if present
  await sql`DELETE FROM account WHERE user_id IN (SELECT id FROM "user" WHERE email = ${email})`;
  await sql`DELETE FROM "user" WHERE email = ${email}`;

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
