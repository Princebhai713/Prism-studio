import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "./lib/site-config";

const REDIRECT_HOSTS = new Set([
  "prismwebstudio.mintx.online",
  `www.${siteConfig.canonicalHost}`,
]);

function shouldRedirectHost(hostname: string): boolean {
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".vercel.app")
  ) {
    return false;
  }

  return REDIRECT_HOSTS.has(hostname) || hostname.endsWith(".mintx.online");
}

export function middleware(request: NextRequest) {
  const hostHeader = request.headers.get("host") ?? request.nextUrl.host;
  const hostname = hostHeader.split(":")[0].toLowerCase().trim();

  if (shouldRedirectHost(hostname)) {
    const targetUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      siteConfig.url
    );
    return NextResponse.redirect(targetUrl, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2|ttf|eot|otf|mp4|webm|map)$).*)",
  ],
};
