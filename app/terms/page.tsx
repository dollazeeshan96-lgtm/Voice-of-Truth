import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service - Voice of Truth",
  description: "Terms of service for Voice of Truth",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-12">Terms of Service</h1>

        <div className="space-y-8 text-foreground/80">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">1. Agreement to Terms</h2>
            <p className="leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this
              agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">2. Use License</h2>
            <p className="mb-3 leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on Voice
              of Truth's website for personal, non-commercial transitory viewing only. This is the grant of a license,
              not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display</li>
              <li>Attempting to decompile or reverse engineer any software contained on the website</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">3. Disclaimer</h2>
            <p className="leading-relaxed">
              The materials on Voice of Truth's website are provided on an 'as is' basis. Voice of Truth makes no
              warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without
              limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of rights.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">4. Limitations</h2>
            <p className="leading-relaxed">
              In no event shall Voice of Truth or its suppliers be liable for any damages (including, without
              limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or
              inability to use the materials on Voice of Truth's website, even if Voice of Truth or an authorized
              representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">5. Accuracy of Materials</h2>
            <p className="leading-relaxed">
              The materials appearing on Voice of Truth's website could include technical, typographical, or
              photographic errors. Voice of Truth does not warrant that any of the materials on its website are
              accurate, complete, or current. Voice of Truth may make changes to the materials contained on its website
              at any time without notice.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">6. Links</h2>
            <p className="leading-relaxed">
              Voice of Truth has not reviewed all of the sites linked to its website and is not responsible for the
              contents of any such linked site. The inclusion of any link does not imply endorsement by Voice of Truth
              of the site. Use of any such linked website is at the user's own risk.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">7. Modifications</h2>
            <p className="leading-relaxed">
              Voice of Truth may revise these terms of service for its website at any time without notice. By using this
              website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">8. Governing Law</h2>
            <p className="leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction
              in which Voice of Truth operates, and you irrevocably submit to the exclusive jurisdiction of the courts
              in that location.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-foreground">9. Contact Information</h2>
            <p className="leading-relaxed">
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <p className="mt-3">
              Email:{" "}
              <a href="mailto:legal@voiceoftruth.com" className="text-accent hover:underline">
                legal@voiceoftruth.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
