import type React from "react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminMobileSidebar } from "@/components/admin/mobile-sidebar"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    // Redirect to login if no user
    redirect("/auth/login")
  }

  // Since middleware now handles role checking, we can simplify this
  // But we'll keep a basic check as a fallback
  const { data: profile, error: profileError } = await supabase.from("profiles").select("role").eq("id", user.id).single()

  // If there's an error fetching the profile or the user doesn't have the right role
  if (profileError || !profile || !["admin", "editor"].includes(profile.role)) {
    // Redirect to homepage
    redirect("/")
  }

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
}