import { cookies } from "next/headers";

const TOKEN_KEY = "token";

export function generateToken(email: string) {
  return `mock-token-${email}-${Date.now()}`;
}

export async function setAuthCookie(token: string) {
  const storedCookie = await cookies();
  storedCookie.set(TOKEN_KEY, token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60,
    path: "/",
  });
}

export async function clearAuthCookie() {
  const storedCookie = await cookies();
  storedCookie.delete(TOKEN_KEY);
}

export async function getAuthToken() {
  const storedCookie = await cookies();
  return storedCookie.get(TOKEN_KEY)?.value || null;
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
  return emailRegex.test(email);
}
