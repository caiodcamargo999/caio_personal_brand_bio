import { NextRequest, NextResponse } from 'next/server';
import { getLocale } from './i18n/request';

const SUPPORTED_LOCALES = new Set(['en', 'pt', 'es']);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow root-level SEO / GEO / static files straight through without redirects
  if (
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/llms.txt' ||
    pathname === '/llms-full.txt' ||
    pathname === '/manifest.webmanifest' ||
    pathname === '/favicon.ico' ||
    pathname.startsWith('/.well-known')
  ) {
    return NextResponse.next();
  }

  // Check if the pathname already starts with a supported locale
  const firstSegment = pathname.split('/')[1];
  if (SUPPORTED_LOCALES.has(firstSegment)) {
    return NextResponse.next();
  }

  // Instant zero-network locale detection (edge geo header -> Accept-Language -> en)
  const locale = getLocale(request);
  const newPath = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  const newUrl = new URL(newPath, request.url);
  // Preserve UTM & ad tracking query params (fbclid, gclid, ttclid, utm_*) for 100% attribution
  newUrl.search = request.nextUrl.search;

  return NextResponse.redirect(newUrl, 307);
}

export const config = {
  matcher: [
    '/((?!_next|api|favicon\\.ico|images|logos|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|\\.well-known).*)',
  ],
};
