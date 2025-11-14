import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-4xl font-serif font-bold">Terms of Service</CardTitle>
            <p className="text-foreground/70 mt-2">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Agreement to Terms</h2>
            <p>
              These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf 
              of an entity ("you") and Voice of Truth ("we," "us," or "our"), concerning your access to and use of the 
              website and services.
            </p>
            <p>
              You agree that by accessing the Services, you have read, understood, and agreed to be bound by all of these 
              Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited 
              from using the Services and you must discontinue use immediately.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Intellectual Property Rights</h2>
            <p>
              Unless otherwise indicated, the Services are our proprietary property and all source code, databases, 
              functionality, software, website designs, audio, video, text, photographs, and graphics on the Services 
              (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") 
              are owned or controlled by us or licensed to us.
            </p>
            <p>
              The Content and the Marks are provided on the Services "AS IS" for your information and personal use only. 
              Except as expressly provided in these Terms of Service, no part of the Services and no Content or Marks may 
              be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, 
              transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">User Representations</h2>
            <p>
              By using the Services, you represent and warrant that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>All registration information you submit will be true, accurate, current, and complete</li>
              <li>You have the legal capacity and you agree to comply with these Terms of Service</li>
              <li>You are not a minor in the jurisdiction in which you reside</li>
              <li>You will not access the Services through automated or non-human means</li>
              <li>You will not use the Services for any illegal or unauthorized purpose</li>
              <li>Your use of the Services will not violate any applicable law or regulation</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Prohibited Activities</h2>
            <p>
              You may not access or use the Services for any purpose except that which is permitted by these Terms of Service. 
              As a user of the Services, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Systematically retrieve data or other content from the Services to create or compile a collection</li>
              <li>Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information</li>
              <li>Circumvent, disable, or otherwise interfere with security-related features of the Services</li>
              <li>Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Services</li>
              <li>Use any information obtained from the Services in order to harass, abuse, or harm another person</li>
              <li>Make improper use of our support services or submit false reports of abuse or misconduct</li>
              <li>Use the Services in a manner inconsistent with any applicable laws or regulations</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">User Generated Contributions</h2>
            <p>
              The Services may invite you to chat, contribute to, or participate in blogs, message boards, online forums, 
              and other functionality during which you may create, submit, post, display, transmit, perform, distribute, 
              or otherwise make available materials or content. Any submission or posting to the Services is referred to 
              as a "Contribution."
            </p>
            <p>
              By posting your Contributions, you grant us a license to use, reproduce, distribute, and display such 
              Contributions in connection with our Services.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Services Management</h2>
            <p>
              We reserve the right, but not the obligation, to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Monitor the Services for violations of these Terms of Service</li>
              <li>Take appropriate legal action against anyone who, in our sole discretion, violates the law or these Terms of Service</li>
              <li>Refuse, restrict access to, limit the availability of, or disable any of your Contributions or any portion thereof</li>
              <li>Manage the Services in a manner designed to protect our rights and property and to facilitate the proper functioning of the Services</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Term and Termination</h2>
            <p>
              These Terms of Service shall remain in full force and effect while you use the Services. Without limiting 
              any other provision of these Terms of Service, we reserve the right to, in our sole discretion and without 
              notice or liability, deny access to and use of the Services to any person for any reason or for no reason.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Modifications and Interruptions</h2>
            <p>
              We reserve the right to change, modify, or remove the contents of the Services at any time or for any reason 
              at our sole discretion without notice. However, no amendment to or modification of these Terms of Service 
              will have any effect on these Terms of Service.
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Governing Law</h2>
            <p>
              These Terms of Service and your use of the Services are governed by and construed in accordance with the 
              laws of [Your Jurisdiction] applicable to agreements made and to be entirely performed in [Your Jurisdiction].
            </p>

            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">Contact Us</h2>
            <p>
              In order to resolve a complaint regarding the Services or to receive further information regarding use of 
              the Services, please contact us at:
            </p>
            <p className="mt-4">
              Voice of Truth<br />
              [Your Email Address]<br />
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