import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected routes that require authentication
const PROTECTED_ROUTES = ['/dashboard', '/profile', '/chat', '/crop-diagnosis', '/schemes'];

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // In demo mode (no valid Supabase URL), allow all routes
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const isDemoMode = !supabaseUrl || supabaseUrl === 'https://placeholder.supabase.co';

    if (isDemoMode) return NextResponse.next();

    // Check if route needs protection
    const isProtected = PROTECTED_ROUTES.some(route => pathname.startsWith(route));
    if (!isProtected) return NextResponse.next();

    // Check for session cookie
    const sessionCookie = request.cookies.get('sb-access-token') || request.cookies.get('supabase-auth-token');
    if (!sessionCookie) {
        const loginUrl = new URL('/auth/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/profile/:path*', '/chat/:path*', '/crop-diagnosis/:path*', '/schemes/:path*'],
};
