"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_CATEGORIES = [
  { name: "Politics", slug: "politics" },
  { name: "Current Affairs", slug: "current-affairs" },
  { name: "Sports", slug: "sports" },
  { name: "Others", slug: "others" },
] as const

const navLinkClass = "text-foreground hover:text-accent font-medium transition-colors whitespace-nowrap"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div className="text-xl font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Voice of Truth
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_CATEGORIES.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`} className={navLinkClass}>
                {category.name}
              </Link>
            ))}
            <Link href="/archive" className={navLinkClass}>
              Archive
            </Link>
            <Link href="/about" className={navLinkClass}>
              About
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link href="/search">
              <Button variant="ghost" size="icon" className="hover:bg-input rounded-lg">
                🔍
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className="hidden sm:inline-flex bg-accent hover:bg-accent-dark text-white shadow-lg">
                Sign In
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-input rounded-lg transition-colors"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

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
                <Link href={href}>{category.name}</Link>
              </Button>
            )
          })}
        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-in slide-in-left">
            <Link href="/archive" className="block px-4 py-2 hover:bg-input rounded-lg transition-colors">
              Archive
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-input rounded-lg transition-colors">
              About
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
