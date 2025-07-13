import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function PrivacyPolicy() {
  const lastUpdated = "July 11, 2025";

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              PRIVACY POLICY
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
              <CardTitle className="text-cyan-400">Introduction</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                Primorpho ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
              <p>
                Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access our website or use our services.
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <h4 className="text-purple-400 font-semibold">Personal Information</h4>
              <p>We may collect the following personal information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Name and contact information (email address, phone number)</li>
                <li>Business information (company name, industry, website URL)</li>
                <li>Project requirements and preferences</li>
                <li>Communication records and feedback</li>
              </ul>

              <h4 className="text-purple-400 font-semibold">Technical Information</h4>
              <p>We automatically collect certain technical information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>IP address and location data</li>
                <li>Browser type and version</li>
                <li>Device information and operating system</li>
                <li>Website usage patterns and analytics</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>We use the collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Providing and improving our web design and development services</li>
                <li>Communicating with you about projects, updates, and support</li>
                <li>Processing payments and managing client relationships</li>
                <li>Analyzing website performance and user experience</li>
                <li>Marketing our services (with your consent)</li>
                <li>Complying with legal obligations and protecting our rights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Information Sharing</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>With trusted service providers who assist in our operations</li>
                <li>To comply with legal requirements or court orders</li>
                <li>To protect our rights, property, or safety</li>
                <li>In connection with a business transfer or merger</li>
                <li>With your explicit consent</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Data Security</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure data storage and regular backups</li>
                <li>Access controls and authentication procedures</li>
                <li>Regular security audits and updates</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access: Request a copy of the personal information we hold about you</li>
                <li>Correction: Request correction of inaccurate or incomplete information</li>
                <li>Deletion: Request deletion of your personal information</li>
                <li>Portability: Request transfer of your data to another service provider</li>
                <li>Objection: Object to processing of your personal information</li>
                <li>Withdraw consent: Withdraw consent for marketing communications</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Cookies and Tracking</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences.
              </p>
              <p>
                Types of cookies we use:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Essential cookies for website functionality</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>Performance cookies to optimize website speed</li>
                <li>Marketing cookies (with your consent)</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="space-y-2">
                <p><strong>Email:</strong> privacy@primorpho.com</p>
                <p><strong>Website:</strong> primorpho.com/contact</p>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-cyan-400">Changes to This Policy</CardTitle>
            </CardHeader>
            <CardContent className="text-readable space-y-4">
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>
    </div>
  );
}