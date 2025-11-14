import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")

  if (code) {
    try {
      const supabase = await createClient()
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
      
      if (exchangeError) {
        console.error("Session exchange error:", exchangeError)
        // Redirect to login on error
        return NextResponse.redirect(new URL("/auth/login", request.url))
      }
      
      // Get user role and redirect accordingly
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError) {
        console.error("User fetch error:", userError)
        // Redirect to login on error
        return NextResponse.redirect(new URL("/auth/login", request.url))
      }
      
      if (user) {
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()
        
        if (profileError) {
          console.error("Profile error:", profileError)
          // Redirect to homepage on profile error
          return NextResponse.redirect(new URL("/", request.url))
        }
        
        if (!profile) {
          // Redirect to homepage if no profile
          return NextResponse.redirect(new URL("/", request.url))
        }
        
        if (profile.role === 'admin' || profile.role === 'editor') {
          // Redirect to admin panel for admin/editor users
          return NextResponse.redirect(new URL("/admin", request.url))
        }
      }
    } catch (error) {
      console.error("Unexpected error in auth callback:", error)
      // Redirect to login on unexpected errors
      return NextResponse.redirect(new URL("/auth/login", request.url))
    }
  }

  // Default redirect to homepage for regular users or if there's an error
  return NextResponse.redirect(new URL("/", request.url))
}