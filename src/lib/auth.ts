import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "horizon_admin_session";
const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days

function getSecret(): string {
  return (
    process.env.ADMIN_SECRET ||
    process.env.SESSION_SECRET ||
    "horizon-digital-production-secret-admin-session-salt-key-2026"
  );
}

export function getAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || "admin@horizondigital.hq").toLowerCase().trim(),
    password: process.env.ADMIN_PASSWORD || "Horizon@2026!",
  };
}

export function verifyAdminCredentials(email: string, pass: string): boolean {
  const { email: configuredEmail, password: configuredPassword } = getAdminCredentials();
  const inputEmail = (email || "").toLowerCase().trim();
  const inputPass = (pass || "").trim();

  // Constant-time comparison to prevent timing attacks
  const emailMatch =
    inputEmail.length === configuredEmail.length &&
    crypto.timingSafeEqual(Buffer.from(inputEmail), Buffer.from(configuredEmail));

  const passMatch =
    inputPass.length === configuredPassword.length &&
    crypto.timingSafeEqual(Buffer.from(inputPass), Buffer.from(configuredPassword));

  return Boolean(emailMatch && passMatch);
}

export function createSignedSessionToken(email: string): string {
  const secret = getSecret();
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    email: email.toLowerCase(),
    role: "admin",
    iat: now,
    exp: now + SESSION_MAX_AGE_SECONDS,
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payloadBase64)
    .digest("base64url");

  return `${payloadBase64}.${signature}`;
}

export function verifySessionToken(token: string): { email: string; role: string } | null {
  if (!token || typeof token !== "string" || !token.includes(".")) {
    return null;
  }

  const [payloadBase64, signature] = token.split(".");
  if (!payloadBase64 || !signature) {
    return null;
  }

  const secret = getSecret();
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(payloadBase64)
    .digest("base64url");

  if (signature.length !== expectedSignature.length) {
    return null;
  }

  const valid = crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );

  if (!valid) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(payloadBase64, "base64url").toString("utf-8"));
    const now = Math.floor(Date.now() / 1000);

    if (payload.exp && payload.exp < now) {
      return null; // Expired
    }

    if (payload.role !== "admin") {
      return null;
    }

    return {
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

/**
 * Server-side helper to check if current request has a valid admin session
 */
export async function getAdminSession(): Promise<{ email: string; role: string } | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME);
  if (!sessionCookie?.value) {
    return null;
  }
  return verifySessionToken(sessionCookie.value);
}

/**
 * API route helper to validate admin request
 */
export function validateAdminRequest(
  req: NextRequest
): { authenticated: boolean; email?: string } {
  const sessionCookie = req.cookies.get(ADMIN_COOKIE_NAME);
  if (!sessionCookie?.value) {
    return { authenticated: false };
  }

  const verified = verifySessionToken(sessionCookie.value);
  if (!verified) {
    return { authenticated: false };
  }

  return { authenticated: true, email: verified.email };
}
