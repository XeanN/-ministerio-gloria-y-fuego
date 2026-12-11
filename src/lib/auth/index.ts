import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { admin } from "better-auth/plugins";
import { getDb } from "../db";
import * as schema from "../db/schema";
import { accessControl, authRoles } from "./roles";

// PBKDF2 via Web Crypto API — works on CF Workers, Vercel and Node.js without CPU limits
const ITERATIONS = 100_000;
const KEY_LEN = 32;

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, KEY_LEN * 8);
  const toHex = (b: Uint8Array) => Array.from(b).map(x => x.toString(16).padStart(2, "0")).join("");
  return `${toHex(salt)}:${toHex(new Uint8Array(bits))}`;
}

async function verifyPassword({ hash, password }: { hash: string; password: string }): Promise<boolean> {
  const [saltHex, hashHex] = hash.split(":");
  if (!saltHex || !hashHex) return false;
  const salt = Uint8Array.from(saltHex.match(/.{2}/g)!.map(b => parseInt(b, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, KEY_LEN * 8);
  const toHex = (b: Uint8Array) => Array.from(b).map(x => x.toString(16).padStart(2, "0")).join("");
  return toHex(new Uint8Array(bits)) === hashHex;
}

export function getAuth() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("Configura BETTER_AUTH_SECRET con al menos 32 caracteres.");
  if (!process.env.BETTER_AUTH_URL) throw new Error("Configura BETTER_AUTH_URL.");

  return betterAuth({
    appName: "Ministerio Gloria y Fuego",
    secret,
    baseURL: process.env.BETTER_AUTH_URL,
    database: drizzleAdapter(getDb(), { provider: "pg", schema }),
    emailAndPassword: { enabled: true, disableSignUp: true, password: { hash: hashPassword, verify: verifyPassword } },
    plugins: [admin({ ac: accessControl, roles: authRoles, defaultRole: "editor", adminRoles: ["admin"] })],
    trustedOrigins: [process.env.NEXT_PUBLIC_SITE_URL, process.env.BETTER_AUTH_URL].filter((origin): origin is string => Boolean(origin)),
    advanced: { database: { generateId: "uuid" } },
  });
}
