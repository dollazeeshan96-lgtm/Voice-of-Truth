"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

const NAV_CATEGORIES = [
  { name: "Politics", slug: "politics" },
  { name: "Current Affairs", slug: "current-affairs" },
  { name: "Sports", slug: "sports" },
  { name: "Business", slug: "business" },
  { name: "Education", slug: "education" },
] as const

const navLinkClass =
  "text-foreground hover:text-accent font-medium transition-colors whitespace-nowrap"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loadingUser, setLoadingUser] = useState(true)

  const pathname = usePathname()

  useEffect(() => {
    const supabase = createClient()

    let mounted = true

    async function loadUserAndProfile() {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser()

        if (userError) {
          console.error("Header user error:", userError)
        }

        if (!mounted) return

        setUser(user)

        if (!user) {
          setProfile(null)
          setLoadingUser(false)
          return
        }

        const {
          data: profileData,
          error: profileError,
        } = await supabase
          .from("profiles")
          .select("id, email, full_name, role")
          .eq("id", user.id)
          .maybeSingle()

        if (profileError) {
          console.error(
            "Header profile error:",
            profileError,
          )
        }

        console.log("HEADER AUTH USER:", user.email)
        console.log("HEADER PROFILE:", profileData)
        console.log("HEADER ROLE:", profileData?.role)

        if (!mounted) return

        setProfile(profileData)
      } catch (error) {
        console.error(
          "Header authentication error:",
          error,
        )

        if (mounted) {
          setUser(null)
          setProfile(null)
        }
      } finally {
        if (mounted) {
          setLoadingUser(false)
        }
      }
    }

    loadUserAndProfile()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log("AUTH EVENT:", event)

        if (!mounted) return

        setUser(session?.user ?? null)

        // Don't query Supabase directly inside the
        // auth callback. Load it separately.
        setTimeout(() => {
          if (mounted) {
            loadUserAndProfile()
          }
        }, 0)
      },
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const isAdmin =
    profile?.role === "admin" ||
    profile?.role === "editor"

  const displayName =
    profile?.full_name ||
    user?.email?.split("@")[0] ||
    "Account"

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">
                V
              </span>
            </div>

            <div className="text-xl font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Voice of Truth
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">

            {NAV_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className={navLinkClass}
              >
                {category.name}
              </Link>
            ))}

            <Link
              href="/archive"
              className={navLinkClass}
            >
              Archive
            </Link>

            <Link
              href="/about"
              className={navLinkClass}
            >
              About
            </Link>

            <Link
              href="/categories"
              className={navLinkClass}
            >
              Explore
            </Link>

          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">

            <Link href="/search">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-input rounded-lg"
              >
                🔍
              </Button>
            </Link>

            {!loadingUser && user && isAdmin && (
              <Link href="/admin">
                <Button className="bg-accent hover:bg-accent-dark text-white shadow-lg">
                  Admin Panel
                </Button>
              </Link>
            )}

            {!loadingUser && user && !isAdmin && (
              <span className="hidden sm:block text-sm font-medium">
                {displayName}
              </span>
            )}

            {!loadingUser && !user && (
              <Link href="/auth/login">
                <Button className="hidden sm:inline-flex bg-accent hover:bg-accent-dark text-white shadow-lg">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-input rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* Mobile categories */}
        <nav
          className="md:hidden flex items-center gap-2 overflow-x-auto border-t border-border py-2.5 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Categories"
        >
          {NAV_CATEGORIES.map((category) => {
            const href = `/categories/${category.slug}`
            const isActive = pathname === href

            return (
              <Button
                key={category.slug}
                asChild
                size="sm"
                variant={isActive ? "default" : "outline"}
                className={cn(
                  "shrink-0 rounded-lg shadow-none",
                  isActive
                    ? "bg-accent text-white hover:bg-accent-dark"
                    : "border-border bg-background hover:border-accent hover:bg-input hover:text-accent",
                )}
              >
                <Link href={href}>
                  {category.name}
                </Link>
              </Button>
            )
          })}
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">

            <Link
              href="/categories"
              className="block px-4 py-2 hover:bg-input rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              Explore Categories
            </Link>

            <Link
              href="/archive"
              className="block px-4 py-2 hover:bg-input rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              Archive
            </Link>

            <Link
              href="/about"
              className="block px-4 py-2 hover:bg-input rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>

            {user && isAdmin && (
              <Link
                href="/admin"
                className="block px-4 py-2 hover:bg-input rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                Admin Panel
              </Link>
            )}

          </nav>
        )}

      </div>
    </header>
  )
}