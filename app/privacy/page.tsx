import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Voice of Truth",
  description: "Privacy policy for Voice of Truth",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-12">Privacy Policy</h1>

        <div className="space-y-8 text-foreground/80">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">1. Introduction</h2>
            <p className="leading-relaxed">
              Voice of Truth ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">2. Information We Collect</h2>
            <p className="mb-3 leading-relaxed">
              We may collect information about you in a variety of ways. The information we may collect on the Site
              includes:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Personal Data: Personally identifiable information, such as your name, shipping address, email address,
                and telephone number, that you voluntarily give to us when you register with the Site or when you choose
                to participate in various activities related to the Site.
              </li>
              <li>
                Financial Data: Financial information, such as data related to your payment method (e.g., valid credit
                card number, card brand, expiration date) that we may collect when you purchase, order, return,
                exchange, or request information about our services from the Site.
              </li>
              <li>
                Data From Social Networks: User information from social networks, including your name, your social
                network username, location, gender, birth date, email address, profile picture, and public data for
                contacts, if you connect your account to such social networks.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">3. Use of Your Information</h2>
            <p className="mb-3 leading-relaxed">
              Having accurate information about you permits us to provide you with a smooth, efficient, and customized
              experience. Specifically, we may use information collected about you via the Site to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Generate a personal profile about you so that future visits to the Site will be personalized as
                possible.
              </li>
              <li>Increase the efficiency and operation of the Site.</li>
              <li>Monitor and analyze usage and trends to improve your experience with the Site.</li>
              <li>Notify you of updates to the Site.</li>
              <li>Offer new products, services, and/or recommendations to you.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">4. Disclosure of Your Information</h2>
            <p className="leading-relaxed">
              We may share information we have collected about you in certain situations:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
              <li>By Law or to Protect Rights</li>
              <li>Third-Party Service Providers</li>
              <li>Marketing Communications</li>
              <li>Online Postings</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">5. Security of Your Information</h2>
            <p className="leading-relaxed">
              We use administrative, technical, and physical security measures to protect your personal information.
              However, perfect security is not guaranteed, and we cannot ensure or warrant the security of any
              information you transmit to us or receive from us.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">6. Contact Us</h2>
            <p className="leading-relaxed">
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <p className="mt-3">
              Email:{" "}
              <a href="mailto:privacy@voiceoftruth.com" className="text-accent hover:underline">
                privacy@voiceoftruth.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
