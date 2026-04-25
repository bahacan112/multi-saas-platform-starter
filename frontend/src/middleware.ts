import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  // Get hostname (e.g., tenant1.localhost:3000 -> tenant1.localhost)
  const hostname = request.headers.get('host') || '';

  // Allowed domains
  const baseDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
  
  // Extract subdomain
  const currentHost = hostname.replace(`.${baseDomain}`, '');
  
  // If no subdomain (e.g., localhost:3000) or www, then route to main app
  if (currentHost === hostname || currentHost === 'www' || currentHost === baseDomain) {
    // Ana domain (public veya admin landing page)
    // Eğer /admin path'indeyse ana admin sayfasına gitsin, değilse public sayfaya
    return NextResponse.rewrite(new URL(`/main${url.pathname}`, request.url));
  }

  // Subdomain detected! Route to tenant specific folder
  return NextResponse.rewrite(new URL(`/tenant/${currentHost}${url.pathname}`, request.url));
}
