import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Mock middleware for demo purposes
// In a real application, this would validate JWT tokens or session cookies
export function middleware(request: NextRequest) {
  // Protected routes that require authentication
  const protectedPaths = ["/admin", "/profile"]

  const isProtectedPath = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))

  if (isProtectedPath) {
    // In a real app, check for valid auth token here
    // For demo, we'll let the client-side handle auth redirects
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/profile/:path*"],
}
