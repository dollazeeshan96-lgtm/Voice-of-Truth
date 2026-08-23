import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  const supabaseResponse = NextResponse.next({
    request,
  })

  // Check if user has auth token
  const token = request.cookies.get("sb-auth-token")?.value

  // Redirect unauthenticated users to login when accessing admin routes
  if (request.nextUrl.pathname.startsWith("/admin") && !token) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
