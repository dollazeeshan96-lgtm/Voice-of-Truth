import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// This endpoint should be protected in production!
// For development only - remove or secure properly before deploying

export async function POST(request: Request) {
  const { email, password, fullName } = await request.json()
  
  try {
    const supabase = await createClient()
    
    // Create user in auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName }
    })
    
    if (authError) {
      console.error("Auth error:", authError)
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }
    
    // Update profile to admin role
    const { error: profileError } = await supabase
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", authData.user.id)
    
    if (profileError) {
      console.error("Profile error:", profileError)
      return NextResponse.json({ error: profileError.message }, { status: 400 })
    }
    
    return NextResponse.json({ success: true, userId: authData.user.id })
  } catch (error) {
    console.error("Unexpected error:", error)
    return NextResponse.json({ error: "Failed to create admin user" }, { status: 500 })
  }
}