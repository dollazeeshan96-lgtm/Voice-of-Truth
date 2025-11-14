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
      
      // Get user and profile information
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError) {
        console.error("User fetch error:", userError)
        // Redirect to login on error
        return NextResponse.redirect(new URL("/auth/login", request.url))
      }
      
      if (user) {
        // Check if profile exists, create if it doesn't
        const { data: existingProfile, error: profileCheckError } = await supabase
          .from('profiles')
          .select('id, role')
          .eq('id', user.id)
          .maybeSingle()
        
        let profile
        if (profileCheckError || !existingProfile) {
          // Create profile if it doesn't exist
          const { data: newProfile, error: createProfileError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email,
              full_name: user.user_metadata?.full_name || '',
              role: 'author' // Default role
            })
            .select('id, role')
            .single()
          
          if (createProfileError) {
            console.error("Profile creation error:", createProfileError)
            // Redirect to homepage on profile creation error
            return NextResponse.redirect(new URL("/", request.url))
          }
          
          profile = newProfile
        } else {
          profile = existingProfile
        }
        
        if (!profile) {
          // Redirect to homepage if no profile
          return NextResponse.redirect(new URL("/", request.url))
        }
        
        // Check if user should be admin (you can add your own logic here)
        // For now, we'll check if the user's email is in a special list or has a specific domain
        const isAdmin = profile.role === 'admin' || profile.role === 'editor'
        
        if (isAdmin) {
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