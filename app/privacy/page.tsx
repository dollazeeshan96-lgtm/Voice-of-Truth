import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-4xl font-serif font-bold">Privacy Policy</CardTitle>
            <p className="text-foreground/70 mt-2">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Introduction</h2>
            <p>
              Welcome to Voice of Truth. We are committed to protecting your personal information and your right to privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
              website and use our services.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Information We Collect</h2>
            <h3 className="text-xl font-serif font-bold mt-6 mb-3">Personal Information</h3>
            <p>
              We may collect personal information that you voluntarily provide to us when you register on the Services, 
              express an interest in obtaining information about us or our products and services, participate in activities 
              on the Services, or otherwise contact us.
            </p>
            <p>
              The personal information we collect may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Mailing address</li>
              <li>Account passwords</li>
              <li>Contact preferences</li>
              <li>Payment information</li>
            </ul>

            <h3 className="text-xl font-serif font-bold mt-6 mb-3">Information Automatically Collected</h3>
            <p>
              We automatically collect certain information when you visit, use, or navigate the Services. This information 
              does not reveal your specific identity but may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Device information (browser type, IP address, unique device identifiers)</li>
              <li>Usage data (pages visited, time spent, features used)</li>
              <li>Location data (approximate location based on IP address)</li>
              <li>Cookie and tracking technology data</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">How We Use Your Information</h2>
            <p>We use personal information collected via our Services for a variety of business purposes, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To facilitate account creation and logon process</li>
              <li>To manage user accounts</li>
              <li>To send administrative information</li>
              <li>To respond to user inquiries</li>
              <li>To enforce our terms and policies</li>
              <li>To protect our Services and users</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Sharing Your Information</h2>
            <p>
              We may process or share your data that we hold based on the following legal basis:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Consent:</strong> We may process your data if you have given us specific consent.</li>
              <li><strong>Legitimate Interests:</strong> We may process your data when it is reasonably necessary to achieve our legitimate business interests.</li>
              <li><strong>Performance of a Contract:</strong> Where we have entered into a contract with you.</li>
              <li><strong>Legal Obligations:</strong> We may disclose your information where we are legally required to do so.</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Data Security</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. 
              While we have taken reasonable steps to secure the personal information you provide to us, please be aware 
              that despite our efforts, no security measures are perfect or impenetrable.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Your Privacy Rights</h2>
            <p>
              Depending on your location, you may have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The right to access and obtain a copy of your personal information</li>
              <li>The right to rectify inaccurate personal information</li>
              <li>The right to erase your personal information</li>
              <li>The right to restrict the processing of your personal information</li>
              <li>The right to data portability</li>
              <li>The right to withdraw consent</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, you may email us at privacy@voiceoftruth.com 
              or by post to:
            </p>
            <p className="mt-4">
              Voice of Truth<br />
              [Your Address]<br />
              [City, State ZIP Code]<br />
              [Country]
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}