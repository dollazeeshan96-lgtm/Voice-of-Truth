import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary to-primary/95 text-white border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <h3 className="text-lg font-bold">Voice of Truth</h3>
            </div>
            <p className="text-sm text-white/70">Quality journalism for the modern world.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-white/70 hover:text-accent transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/archive" className="text-white/70 hover:text-accent transition-colors">
                  Archive
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-accent transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-white/70 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/70 hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <p className="text-sm text-white/70">
              Email:{" "}
              <a
                href="mailto:hello@voiceoftruth.com"
                className="text-accent hover:text-accent-light transition-colors font-medium"
              >
                hello@voiceoftruth.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 text-center text-sm text-white/60">
          <p>&copy; 2025 Voice of Truth. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
