import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Clock, CheckCircle, Zap, Users, Target, FileText, Star, CheckCircle2, Shield, Award } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import PersonalizedGreeting from "@/components/ui/personalized-greeting";
import tropiKreyolImage from "../assets/tropi-kreyol-flavors.svg";


export default function Home() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized />
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24 pb-8 md:pb-16 px-6 md:px-4 mobile-centered">
        <div className="max-w-7xl mx-auto text-center relative mobile-balanced-padding">

          
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-8 leading-tight page-title px-2 mobile-text-center break-words hyphens-none whitespace-normal">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              CUSTOM WEBSITES
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              THAT WORK
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto mb-4 md:mb-8 px-4 mobile-centered">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-cyan-200 font-medium mb-3 leading-relaxed break-words hyphens-none overflow-wrap-anywhere">
              Custom web design & digital solutions for growing businesses
            </p>
            <p className="text-sm sm:text-base md:text-lg text-readable leading-relaxed break-words hyphens-none overflow-wrap-anywhere">
              We build <span className="text-cyan-300 font-semibold">premium websites and platforms</span> with exceptional functionality and design. Handcrafted solutions built to professional standards.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 justify-center mb-6 md:mb-12 px-4 md:px-8 max-w-4xl mx-auto">
            <Button 
              size="lg" 
              className="relative bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(103,232,249,0.4)] px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6 text-sm sm:text-base md:text-lg font-bold tracking-wide transition-all duration-300 group overflow-hidden w-full"
              asChild
            >
              <Link href="/contact">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-cyan-300/20 to-purple-400/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10 break-words">GET FREE QUOTE</span>
                <ArrowRight className="w-4 h-4 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" />
              </Link>
            </Button>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <Button 
                size="lg" 
                className="relative bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-2 border-purple-400/50 text-white hover:border-purple-400/80 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 group overflow-hidden w-full"
                asChild
              >
                <Link href="/portfolio">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 via-purple-300/20 to-purple-500/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative z-10 break-words">SEE OUR WORK</span>
                </Link>
              </Button>
              <Button 
                size="lg" 
                className="relative bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-400/50 text-white hover:border-yellow-400/80 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 group overflow-hidden w-full"
                asChild
              >
                <Link href="/book-consultation">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-yellow-300/20 to-yellow-500/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative z-10 break-words">BOOK CONSULTATION</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-4 md:p-6 max-w-5xl mx-auto mobile-centered">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center">
                <Clock className="w-6 md:w-8 h-6 md:h-8 text-yellow-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-yellow-300 mb-1 md:mb-2">7+</div>
                <div className="text-yellow-300/70 text-xs md:text-sm tracking-wide">YEARS EXPERIENCE</div>
              </div>
              
              <div className="text-center">
                <CheckCircle className="w-6 md:w-8 h-6 md:h-8 text-green-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-green-300 mb-1 md:mb-2">100%</div>
                <div className="text-green-300/70 text-xs md:text-sm tracking-wide">SATISFACTION</div>
              </div>
              
              <div className="text-center">
                <Zap className="w-6 md:w-8 h-6 md:h-8 text-purple-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-purple-300 mb-1 md:mb-2">2-4</div>
                <div className="text-purple-300/70 text-xs md:text-sm tracking-wide">WEEK DELIVERY</div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Personalized Greeting */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <PersonalizedGreeting />
        </div>
      </section>

      {/* AI Assistant Notice */}
      <section className="py-4 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-sm bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 rounded-lg p-4">
            <div className="flex items-center justify-center gap-3 text-center">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div>
                <p className="text-white text-sm font-semibold">◈ Questions? Melie, our AI assistant, is here to help 24/7</p>
                <p className="text-gray-400 text-xs mt-1">Get instant answers about services, pricing, or project details</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 md:py-16 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="glass-card p-8 md:p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 md:mb-8 font-cyber text-cyan-400 text-heading">
              YOUR WEBSITE, YOUR SUCCESS
            </h2>
            <p className="text-lg md:text-xl mb-8 md:mb-12 text-readable max-w-3xl mx-auto">
              We build websites that work as hard as you do. Professional design meets reliable functionality to give your business a strong online foundation.
            </p>
            <div className="flex flex-col lg:flex-row gap-8 justify-center">
              <Button 
                size="lg" 
                className="glass-button cyber-button bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-12 py-6 text-lg"
                asChild
              >
                <Link href="/contact">
                  GET STARTED
                </Link>
              </Button>
              <Button 
                size="lg" 
                className="glass-button cyber-button bg-yellow-400/20 border-yellow-400 text-yellow-400 hover:bg-yellow-400/30 font-cyber px-12 py-6 text-lg"
                asChild
              >
                <Link href="/tools">
                  WEBSITE ANALYSIS
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                OUR PROCESS
              </span>
            </h2>
            <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
              Simple, proven steps to launch your new website
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We learn about your business and goals",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                    <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 10h8M8 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
                    <circle cx="12" cy="12" r="2" fill="currentColor"/>
                  </svg>
                ),
                color: "cyan"
              },
              {
                step: "02", 
                title: "Design",
                description: "We create the look and user experience",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <rect x="8" y="21" width="8" height="1" rx="0.5" fill="currentColor"/>
                    <path d="M12 17v4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M6 8h12M6 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <path d="M16.5 4.5L19.5 7.5" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                ),
                color: "purple"
              },
              {
                step: "03",
                title: "Build",
                description: "We code your website with modern technology", 
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <rect x="8" y="21" width="8" height="1" rx="0.5" fill="currentColor"/>
                    <path d="M12 17v4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 9l2 2-2 2M14 13h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="19" cy="6" r="1.5" fill="currentColor"/>
                    <path d="M17 8l4-4M17 4l4 4" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
                  </svg>
                ),
                color: "yellow"
              },
              {
                step: "04",
                title: "Launch",
                description: "We test, launch, and provide ongoing support",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                    <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <rect x="8" y="21" width="8" height="1" rx="0.5" fill="currentColor"/>
                    <path d="M12 17v4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M9 12l2-2 4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <path d="M17.5 3.5L20.5 6.5" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                ),
                color: "green"
              }
            ].map((process, index) => (
              <Card key={process.step} className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 hover:border-cyan-400/50 transition-all duration-300 p-6 text-center">
                <div className={`mb-4 p-4 rounded-full bg-${process.color}-400/10 border border-${process.color}-400/30 w-16 h-16 mx-auto flex items-center justify-center text-${process.color}-400`}>
                  {process.icon}
                </div>
                <div className={`text-xs font-bold text-${process.color}-400 mb-2 tracking-wider`}>
                  STEP {process.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{process.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{process.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              className="relative bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-2 border-purple-400/50 text-white hover:border-purple-400/80 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] px-8 py-4 text-lg font-semibold tracking-wide transition-all duration-300 group overflow-hidden"
              asChild
            >
              <Link href="/process">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 via-purple-300/20 to-purple-500/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">Learn More About Our Process</span>
                <ArrowRight className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                FEATURED WORK
              </span>
            </h2>
            <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
              Featured project: KMBX West construction platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {[
              {
                title: "KMBX WEST",
                category: "Construction", 
                image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop",
                results: "+165% Efficiency"
              }
            ].map((project, index) => (
              <Card key={project.title} className="group overflow-hidden backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 hover:border-cyan-400/50 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-xs text-cyan-400 font-semibold mb-1">{project.category}</div>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="text-sm font-semibold text-green-400">{project.results}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/80 px-8 py-4 text-lg font-semibold"
              asChild
            >
              <Link href="/portfolio">
                View Project Details
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Client Testimonials Preview */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                CLIENT SUCCESS
              </span>
            </h2>
            <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
              Real businesses, real results, real satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              {
                name: "Rod Wellington",
                company: "KMBX West",
                text: "Professional, responsive, and results-driven. Primorpho delivered a project management platform that streamlined our operations and improved client communication significantly.",
                results: "+165% efficiency, +89% faster delivery"
              }
            ].map((testimonial, index) => (
              <Card key={testimonial.name} className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 p-6">
                <CardContent className="p-0">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-4 h-4 text-yellow-400">⭐</div>
                    ))}
                  </div>
                  <p className="text-readable leading-relaxed mb-6 text-lg">
                    "{testimonial.text}"
                  </p>
                  <div className="backdrop-blur-sm bg-gray-800/30 border border-gray-600/30 rounded-lg p-4 mb-6">
                    <div className="text-sm font-semibold text-green-400 mb-1">Results:</div>
                    <div className="text-sm text-gray-300">{testimonial.results}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-gray-600"></div>
                    </div>
                    <div>
                      <div className="font-semibold text-cyan-400">{testimonial.name}</div>
                      <div className="text-sm text-purple-400">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/80 px-8 py-4 text-lg font-semibold"
              asChild
            >
              <Link href="/testimonials">
                Read All Testimonials
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Professional Onboarding CTA */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-lg bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-yellow-500/10 border border-cyan-400/30 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                  READY TO START YOUR PROJECT?
                </span>
              </h2>
              <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
                Our professional onboarding process ensures your project starts strong and stays on track
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-white/5 rounded-lg border border-gray-600/30">
                <div className="w-12 h-12 bg-cyan-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">Detailed Intake</h3>
                <p className="text-sm text-gray-400">Share your vision, goals, and requirements with our structured intake form</p>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-lg border border-gray-600/30">
                <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">Clear Process</h3>
                <p className="text-sm text-gray-400">Understand exactly what to expect at each phase of your project</p>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-lg border border-gray-600/30">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-yellow-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">Dedicated Portal</h3>
                <p className="text-sm text-gray-400">Track progress, communicate, and access resources through your client dashboard</p>
              </div>
            </div>

            <div className="text-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8 py-4 text-lg"
                  asChild
                >
                  <Link href="/client-intake">
                    Start Professional Onboarding
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/80 px-8 py-4 text-lg font-semibold"
                  asChild
                >
                  <Link href="/resources">
                    View Onboarding Guide
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-gray-400 mt-4">
                Professional process • Clear communication • Transparent progress tracking
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}