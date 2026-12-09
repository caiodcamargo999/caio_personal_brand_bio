import { NextRequest } from 'next/server';

const COUNTRY_TO_LANGUAGE: Record<string, string> = {
  // Portuguese-speaking countries
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  CV: 'pt',
  GW: 'pt',
  ST: 'pt',
  TL: 'pt',

  // Spanish-speaking countries
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  PE: 'es',
  VE: 'es',
  CL: 'es',
  EC: 'es',
  GT: 'es',
  CU: 'es',
  BO: 'es',
  DO: 'es',
  HN: 'es',
  PY: 'es',
  SV: 'es',
  NI: 'es',
  CR: 'es',
  PA: 'es',
  UY: 'es',
  GQ: 'es',
};

/**
 * Zero-latency locale detection using edge geo headers (Vercel / Cloudflare)
 * with Accept-Language fallback. Never performs external HTTP fetches so
 * TTFB stays < 1ms and ad-click connect rate stays near 100%.
 */
export function getLocale(request: NextRequest): string {
  // 1. Instant edge geo headers injected by Vercel / Cloudflare
  const country = (
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    request.geo?.country ||
    ''
  ).toUpperCase();

  if (country && COUNTRY_TO_LANGUAGE[country]) {
    return COUNTRY_TO_LANGUAGE[country];
  }

  // 2. Instant Accept-Language header fallback
  const acceptLanguage = (request.headers.get('accept-language') || '').toLowerCase();
  if (acceptLanguage) {
    const primaryLang = acceptLanguage.split(',')[0]?.trim() || '';
    if (primaryLang.startsWith('pt')) return 'pt';
    if (primaryLang.startsWith('es')) return 'es';
    if (primaryLang.startsWith('en')) return 'en';
  }

  // 3. Default to English
  return 'en';
}
