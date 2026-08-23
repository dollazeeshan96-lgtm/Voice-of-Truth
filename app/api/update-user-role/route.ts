import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// This endpoint should be protected in production!
// For development only - remove or secure properly before deploying

export async function POST(request: Request) {
  const { email, newRole } = await request.json()
  
  // Validate role
  const validRoles = ['admin', 'editor', 'author', 'subscriber']
  if (!validRoles.includes(newRole)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 })
  }
  
  try {
    const supabase = await createClient()
    
    // First, find the user by email
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single()
    
    if (userError || !userData) {
      console.error("User lookup error:", userError)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }
    
    // Update profile role
    const { error: profileError } = await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", userData.id)
    
    if (profileError) {
      console.error("Profile update error:", profileError)
      return NextResponse.json({ error: profileError.message }, { status: 400 })
    }
    
    return NextResponse.json({ 
      success: true, 
      message: `User ${email} is now a ${newRole}` 
    })
  } catch (error) {
    console.error("Unexpected error:", error)
    return NextResponse.json({ error: "Failed to update user role" }, { status: 500 })
  }
}