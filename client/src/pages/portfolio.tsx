import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24 pb-8 md:pb-16 px-6 md:px-4 mobile-centered">
        <div className="max-w-7xl mx-auto text-center relative mobile-balanced-padding">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-8 leading-tight page-title px-2 mobile-text-center">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              PORTFOLIO
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto mb-8 px-4 mobile-centered">
            <p className="text-lg md:text-2xl text-cyan-200 font-medium mb-3 leading-relaxed break-words">
              Coming Soon - Portfolio Showcase
            </p>
            <p className="text-base md:text-lg text-readable leading-relaxed break-words">
              We're currently curating our best work to showcase here. This section will feature detailed case studies, 
              project highlights, and client success stories that demonstrate our expertise in creating powerful web solutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center mb-6 md:mb-12 px-2 md:px-4 mobile-centered">
            <Button 
              size="lg" 
              className="relative bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(103,232,249,0.4)] px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-bold tracking-wide transition-all duration-300 group overflow-hidden w-full sm:w-auto"
              asChild
            >
              <Link href="/contact">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-cyan-300/20 to-purple-400/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">DISCUSS YOUR PROJECT</span>
                <ArrowRight className="w-5 md:w-6 h-5 md:h-6 ml-3 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                WHAT'S COMING
              </span>
            </h2>
            <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
              Here's what you can expect to see in our portfolio showcase
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {[
              {
                title: "Detailed Case Studies",
                description: "In-depth analysis of project challenges, solutions, and results",
                icon: "📊"
              },
              {
                title: "Client Success Stories", 
                description: "Real testimonials and measurable business impact",
                icon: "🎯"
              },
              {
                title: "Technical Showcases",
                description: "Demonstrations of advanced features and custom solutions",
                icon: "⚡"
              }
            ].map((item, index) => (
              <Card key={item.title} className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 hover:border-cyan-400/50 transition-all duration-300 p-6">
                <CardContent className="p-0">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-readable mb-6 text-lg">
              While our portfolio is being prepared, we're ready to discuss your vision and create something amazing together.
            </p>
            <Button 
              size="lg" 
              className="bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20 hover:border-cyan-400/40 px-8 py-4"
              asChild
            >
              <Link href="/contact">
                <MessageCircle className="w-5 h-5 mr-2" />
                Get Started Today
              </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}