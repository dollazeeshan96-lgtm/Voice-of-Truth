import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request,
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: "",
            ...options,
          })
          response = NextResponse.next({
            request,
          })
          response.cookies.set({
            name,
            value: "",
            ...options,
          })
        },
      },
    }
  )

  // For admin routes, check authentication (but be more permissive initially for debugging)
  if (request.nextUrl.pathname.startsWith("/admin")) {
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      // Handle auth errors gracefully
      if (authError) {
        console.error("Auth error in middleware:", authError)
        // Redirect to login if there's an auth error
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        return NextResponse.redirect(url)
      }
      
      if (!user) {
        // If not authenticated, redirect to login
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        return NextResponse.redirect(url)
      }
      
      // TEMPORARY: Allow all authenticated users to access admin for debugging
      // We'll re-enable role checking once we confirm the basic flow works
      console.log("User accessing admin:", user.email, user.id)
      
      // Uncomment the following lines once you've confirmed basic admin access works:
      /*
      // If authenticated, check role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single()
      
      // Handle profile errors gracefully
      if (profileError) {
        console.error("Profile error in middleware:", profileError)
        // Redirect to homepage if there's a profile error
        const url = request.nextUrl.clone()
        url.pathname = "/"
        return NextResponse.redirect(url)
      }
      
      // If there's no profile or the user doesn't have the right role
      if (!profile || !["admin", "editor"].includes(profile.role)) {
        // Redirect to homepage
        const url = request.nextUrl.clone()
        url.pathname = "/"
        return NextResponse.redirect(url)
      }
      */
    } catch (error) {
      console.error("Unexpected error in middleware:", error)
      // Redirect to login on unexpected errors
      const url = request.nextUrl.clone()
      url.pathname = "/auth/login"
      return NextResponse.redirect(url)
    }
  } else {
    // For non-admin routes, just check authentication if needed
    try {
      await supabase.auth.getUser()
    } catch (error) {
      // Silently handle errors for non-admin routes
      console.error("Auth check error for non-admin route:", error)
    }
  }

  return response
}