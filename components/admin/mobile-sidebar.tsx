"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { AdminSidebar } from "@/components/admin/sidebar"

export function AdminMobileSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  
  const handleNavigation = () => {
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="fixed top-4 left-4 z-50 md:hidden">
          <Menu className="h-4 w-4" />
          <span className="sr-only">Toggle sidebar</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetTitle className="sr-only">Admin Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate through admin panel sections
        </SheetDescription>
        <AdminSidebar onNavigate={handleNavigation} />
      </SheetContent>
    </Sheet>
  )
}