import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us - Voice of Truth",
  description: "Learn about Voice of Truth and our mission to deliver quality journalism",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">About Voice of Truth</h1>
        <p className="text-xl text-foreground/80 mb-8">
          We are committed to delivering accurate, in-depth reporting and analysis on the stories that shape our world.
        </p>
      </section>

      {/* Mission Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-4">Our Mission</h2>
            <p className="text-foreground/80 mb-4 leading-relaxed">
              Voice of Truth exists to provide readers with reliable, well-researched journalism that cuts through the
              noise and delivers meaningful insights into the issues that matter most.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              We believe in the power of quality journalism to inform, educate, and inspire positive change in our
              communities and the world.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-serif font-bold mb-4">Our Values</h2>
            <ul className="space-y-3 text-foreground/80">
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Accuracy:</strong> We verify facts and sources meticulously
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Integrity:</strong> We maintain editorial independence
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Transparency:</strong> We disclose our sources and methods
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Fairness:</strong> We present multiple perspectives
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-serif font-bold mb-8">Our Team</h2>
        <p className="text-foreground/80 mb-8 leading-relaxed">
          Our team consists of experienced journalists, editors, and researchers dedicated to uncovering the truth and
          telling stories that matter. With backgrounds in various fields and regions, we bring diverse perspectives to
          our reporting.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
        <h2 className="text-3xl font-serif font-bold mb-6">Get In Touch</h2>
        <p className="text-foreground/80 mb-6">Have a story tip or feedback? We'd love to hear from you.</p>
        <div className="flex gap-4">
          <Link href="mailto:contact@voiceoftruth.com">
            <Button className="bg-accent hover:bg-accent-dark text-white">Contact Us</Button>
          </Link>
          <Link href="/categories">
            <Button variant="outline">Explore Our Stories</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
