"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { UserDropdown } from "@/components/user-dropdown"

export function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userName, setUserName] = useState<string | null>(null)
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([])
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    
    // Check if user is logged in
    const checkUser = async () => {
      try {
        setLoading(true)
        const { data: { user: currentUser }, error: authError } = await supabase.auth.getUser()
        
        if (authError) {
          console.error("Auth error in header:", authError)
          setUser(null)
          setUserRole(null)
          setUserName(null)
          return
        }
        
        if (currentUser) {
          setUser(currentUser)
          
          // Get user profile (role and name)
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('role, full_name')
            .eq('id', currentUser.id)
            .single()
            
          if (profileError) {
            console.error("Profile error in header:", profileError)
            setUserRole(null)
            setUserName(null)
          } else if (profile) {
            setUserRole(profile.role)
            setUserName(profile.full_name || currentUser.email || 'User')
          }
        } else {
          setUser(null)
          setUserRole(null)
          setUserName(null)
        }
      } catch (error) {
        console.error("Error checking user in header:", error)
        setUser(null)
        setUserRole(null)
        setUserName(null)
      } finally {
        setLoading(false)
      }
    }
    
    checkUser()
    
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user)
        
        // Get user profile (role and name)
        const fetchProfile = async () => {
          try {
            const { data: profile, error: profileError } = await supabase
              .from('profiles')
              .select('role, full_name')
              .eq('id', session.user.id)
              .single()
              
            if (profileError) {
              console.error("Profile error in auth listener:", profileError)
              setUserRole(null)
              setUserName(null)
            } else if (profile) {
              setUserRole(profile.role)
              setUserName(profile.full_name || session.user.email || 'User')
            }
          } catch (error) {
            console.error("Error fetching profile in auth listener:", error)
            setUserRole(null)
            setUserName(null)
          }
        }
        
        fetchProfile()
      } else {
        setUser(null)
        setUserRole(null)
        setUserName(null)
      }
    })
    
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleSignOut = async () => {
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        console.error("Sign out error:", error)
      }
      
      // Force a full page reload to ensure clean state
      window.location.href = '/'
    } catch (error) {
      console.error("Unexpected error during sign out:", error)
      window.location.href = '/'
    }
  }

  // Fetch categories for mobile menu
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('categories')
          .select('id, name, slug')
          .order('name')
          
        if (!error && data) {
          setCategories(data)
        }
      } catch (error) {
        // This error is for debugging purposes - keeping console.error
        console.error("Error fetching categories:", error)
      }
    }
    
    fetchCategories()
  }, [])

  const handleCategoryClick = () => {
    setIsSheetOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button - Only show on home page */}
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="mr-2">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <SheetTitle className="sr-only">Categories</SheetTitle>
                <SheetDescription className="sr-only">
                  Browse articles by category
                </SheetDescription>
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                    <h2 className="text-lg font-semibold">Categories</h2>
                  </div>
                  <nav className="flex-1 py-4 space-y-2">
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/categories/${category.slug}`}
                        className="block px-4 py-2 rounded-lg hover:bg-input transition-colors"
                        onClick={handleCategoryClick}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity min-w-0">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div className="text-xl md:text-2xl font-black text-accent drop-shadow-lg antialiased tracking-tight whitespace-nowrap overflow-hidden overflow-ellipsis">
              Voice of Truth
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/categories" className="text-foreground hover:text-accent font-medium transition-colors">
              Categories
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {loading ? (
              // Show loading state
              <div className="h-10 w-24 bg-input rounded-md animate-pulse"></div>
            ) : user ? (
              userRole === 'admin' || userRole === 'editor' ? (
                <>
                  <Link href="/admin" className="sm:hidden">
                    <Button variant="outline" size="icon">
                      <span className="sr-only">Admin Panel</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard">
                        <rect width="7" height="9" x="3" y="3" rx="1"/>
                        <rect width="7" height="5" x="14" y="3" rx="1"/>
                        <rect width="7" height="9" x="14" y="12" rx="1"/>
                        <rect width="7" height="5" x="3" y="16" rx="1"/>
                      </svg>
                    </Button>
                  </Link>
                  <Link href="/admin" className="hidden sm:block">
                    <Button className="bg-accent hover:bg-accent-dark text-white shadow-lg">
                      Admin Panel
                    </Button>
                  </Link>
                </>
              ) : (
                userName && <UserDropdown userName={userName} />
              )
            ) : (
              <Link href="/auth/login">
                <Button className="hidden sm:inline-flex bg-accent hover:bg-accent-dark text-white shadow-lg">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}