import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const AUTH_COOKIE = "acme_admin_token";

async function hasValidToken(token?: string) {
  const secret = process.env.JWT_SECRET;
  if (!token || !secret || secret.length < 32) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const isAuthed = await hasValidToken(request.cookies.get(AUTH_COOKIE)?.value);
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/login") && isAuthed) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (!pathname.startsWith("/login") && !isAuthed) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};
