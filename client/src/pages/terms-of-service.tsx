import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function TermsOfService() {
  const lastUpdated = "July 11, 2025";

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              TERMS OF SERVICE
            </span>
          </h1>
          <p className="text-readable">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Agreement to Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                These Terms of Service ("Terms") constitute a legally binding agreement between you and Primorpho ("we," "our," or "us") regarding your use of our website and services.
              </p>
              <p>
                By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our website or services.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Services Description</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>Primorpho provides web design and development services, including but not limited to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Custom website design and development</li>
                <li>Mobile optimization and responsive design</li>
                <li>SEO fundamentals and optimization</li>
                <li>Website maintenance and support</li>
                <li>E-commerce setup and integration</li>
                <li>Performance optimization and analytics</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Project Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <h4 className="text-purple-400 font-semibold">Proposals and Contracts</h4>
              <p>
                All projects begin with a detailed proposal outlining scope, timeline, and investment. A signed contract and initial payment are required before work commences.
              </p>

              <h4 className="text-purple-400 font-semibold">Timeline and Deliverables</h4>
              <p>
                Project timelines are estimates based on project complexity and client responsiveness. Delays in client feedback or content provision may affect delivery dates.
              </p>

              <h4 className="text-purple-400 font-semibold">Revisions</h4>
              <p>
                Each project includes a specified number of revision rounds. Additional revisions beyond the agreed scope may incur additional charges.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Payment schedules are outlined in individual project contracts</li>
                <li>Typically, 50% deposit is required to begin work</li>
                <li>Final payment is due upon project completion</li>
                <li>Late payments may incur additional fees</li>
                <li>All payments are non-refundable once work has commenced</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <h4 className="text-purple-400 font-semibold">Client Content</h4>
              <p>
                Clients retain ownership of their content, including text, images, and brand materials provided to us.
              </p>

              <h4 className="text-purple-400 font-semibold">Website Ownership</h4>
              <p>
                Upon full payment, clients receive ownership of their completed website, including custom code and design elements created specifically for their project.
              </p>

              <h4 className="text-purple-400 font-semibold">Portfolio Rights</h4>
              <p>
                We reserve the right to showcase completed projects in our portfolio and marketing materials unless otherwise agreed in writing.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Client Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>Clients are responsible for:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Providing accurate and complete project requirements</li>
                <li>Supplying content, images, and materials in a timely manner</li>
                <li>Responding to requests for feedback within agreed timeframes</li>
                <li>Ensuring all provided content is legally owned or licensed</li>
                <li>Making payments according to the agreed schedule</li>
                <li>Backing up their website and content regularly</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Warranties and Disclaimers</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <h4 className="text-purple-400 font-semibold">Service Warranty</h4>
              <p>
                We warrant that our services will be performed with professional skill and care. We provide a 30-day warranty on website functionality from launch date.
              </p>

              <h4 className="text-purple-400 font-semibold">Disclaimer</h4>
              <p>
                Our services are provided "as is" without warranty of specific results. We do not guarantee website performance metrics, search engine rankings, or business outcomes.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                Our liability is limited to the total amount paid for the specific project. We are not liable for indirect, incidental, or consequential damages, including but not limited to lost profits or business interruption.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Termination</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                Either party may terminate services with written notice. In case of termination:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Client pays for all work completed to date</li>
                <li>We deliver all completed work and assets</li>
                <li>No refunds for payments already made</li>
                <li>Both parties retain their respective intellectual property rights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                Any disputes arising from these Terms or our services will be resolved through binding arbitration in accordance with applicable local laws. Both parties waive the right to jury trial and class action proceedings.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2">
                <p><strong>Email:</strong> legal@primorpho.com</p>
                <p><strong>Website:</strong> primorpho.com/contact</p>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </div>
  );
}