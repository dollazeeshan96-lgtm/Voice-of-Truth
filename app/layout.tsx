import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/sonner"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Voice of Truth - Quality Journalism",
  description: "Discover in-depth reporting and analysis on topics that matter",
  keywords: "news, journalism, articles, reporting, analysis",
  authors: [{ name: "Voice of Truth" }],
  openGraph: {
    title: "Voice of Truth - Quality Journalism",
    description: "Discover in-depth reporting and analysis on topics that matter",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1a1a1a" />
      </head>
      <body className={`${geistSans.className} font-sans`}>
        <Toaster />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
