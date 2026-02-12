import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // For admin pages, we'll let the page components handle auth check
  // This avoids importing Node.js modules in middleware
  // Middleware in Next.js runs in Edge Runtime which doesn't support fs, crypto, etc.
  
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*'
};
