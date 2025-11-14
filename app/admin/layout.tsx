import type React from "react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminMobileSidebar } from "@/components/admin/mobile-sidebar"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError
    } = await supabase.auth.getUser()

    // Handle authentication errors
    if (authError) {
      console.error("Auth error in admin layout:", authError)
      redirect("/auth/login")
    }

    if (!user) {
      // Redirect to login if no user
      redirect("/auth/login")
    }

    // TEMPORARY: Allow all authenticated users for debugging
    console.log("Admin layout accessed by:", user.email, user.id)
    
    // Uncomment the following lines once you've confirmed basic admin access works:
    /*
    // Check if user is admin or editor
    const { data: profile, error: profileError } = await supabase.from("profiles").select("role").eq("id", user.id).single()

    // Handle profile errors
    if (profileError) {
      console.error("Profile error in admin layout:", profileError)
      redirect("/auth/login")
    }

    // If there's no profile or the user doesn't have the right role
    if (!profile || !["admin", "editor"].includes(profile.role)) {
      // Redirect to homepage
      redirect("/")
    }
    */

    return (
      <div className="flex h-screen bg-background">
        {/* Desktop sidebar - hidden on mobile */}
        <div className="hidden md:block w-64 border-r border-border">
          <AdminSidebar />
        </div>

        {/* Mobile sidebar - shown on mobile */}
        <div className="md:hidden">
          <AdminMobileSidebar />
        </div>

        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8 pt-16 md:pt-8">{children}</div>
        </main>
      </div>
    )
  } catch (error) {
    console.error("Unexpected error in admin layout:", error)
    // Redirect to login on unexpected errors
    redirect("/auth/login")
  }
}