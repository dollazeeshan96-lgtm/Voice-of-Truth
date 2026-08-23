import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// This endpoint should be protected in production!
// For development only - remove or secure properly before deploying

export async function POST(request: Request) {
  const { email } = await request.json()
  
  try {
    const supabase = await createClient()
    
    // First, find the user by email
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single()
    
    if (userError) {
      console.error("User lookup error:", userError)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }
    
    // Update profile to admin role
    const { error: profileError } = await supabase
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", userData.id)
    
    if (profileError) {
      console.error("Profile update error:", profileError)
      return NextResponse.json({ error: profileError.message }, { status: 400 })
    }
    
    return NextResponse.json({ success: true, message: `User ${email} is now an admin` })
  } catch (error) {
    console.error("Unexpected error:", error)
    return NextResponse.json({ error: "Failed to make user admin" }, { status: 500 })
  }
}