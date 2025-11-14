import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")

  if (code) {
    const supabase = await createClient()
    await supabase.auth.exchangeCodeForSession(code)
    
    // Get user role and redirect accordingly
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()
      
      if (!profileError && profile) {
        if (profile.role === 'admin' || profile.role === 'editor') {
          return NextResponse.redirect(new URL("/admin/", request.url))
        }
      }
    }
  }

  // Default redirect to homepage for regular users or if there's an error
  return NextResponse.redirect(new URL("/", request.url))
}