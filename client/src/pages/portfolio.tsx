import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Code, TrendingUp, Zap } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";


export default function Portfolio() {
  const projects = [
    {
      title: "TROPI KREYOL FLAVORS",
      category: "RESTAURANT",
      description: "Caribbean restaurant website with online ordering and catering system",
      metrics: { orders: "+220%", bookings: "+145%", speed: "0.8s" },
      tech: ["React", "Stripe", "Firebase"],
      color: "yellow-300",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["Online Ordering", "Reservation System", "Menu Management", "Payment Integration"]
    },
    {
      title: "KMBX WEST",
      category: "CONSTRUCTION",
      description: "Modular homes project management platform with client portal",
      metrics: { efficiency: "+165%", delivery: "+89%", speed: "0.7s" },
      tech: ["Next.js", "PostgreSQL", "AWS"],
      color: "purple-300",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["Project Management", "Client Portal", "Document Sharing", "Progress Tracking"]
    },
    {
      title: "HENRICH LIQUOR",
      category: "SPIRITS & BEVERAGE",
      description: "Premium Caribbean liquor brand with e-commerce and distributor portal",
      metrics: { sales: "+185%", distributors: "+67%", speed: "0.6s" },
      tech: ["React", "Shopify", "Stripe"],
      color: "yellow-400",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["E-commerce Store", "Distributor Portal", "Inventory Management", "Brand Showcase"]
    },
    {
      title: "WELLNESS CLINIC",
      category: "HEALTHCARE",
      description: "Modern medical practice with appointment booking and patient portal",
      metrics: { bookings: "+189%", efficiency: "+134%", speed: "0.6s" },
      tech: ["React", "Node.js", "PostgreSQL"],
      color: "cyan-300",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["Appointment Booking", "Patient Portal", "Medical Records", "Telehealth Integration"]
    },
    {
      title: "TECH STARTUP",
      category: "TECHNOLOGY",
      description: "SaaS platform with dashboard, analytics, and subscription management",
      metrics: { users: "+312%", revenue: "+245%", speed: "0.5s" },
      tech: ["Next.js", "TypeScript", "Stripe"],
      color: "purple-400",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["SaaS Dashboard", "Analytics", "Subscription Management", "API Integration"]
    },
    {
      title: "LAW FIRM",
      category: "LEGAL",
      description: "Professional law firm website with case management and client portal",
      metrics: { leads: "+198%", consultations: "+156%", speed: "0.7s" },
      tech: ["React", "Firebase", "Stripe"],
      color: "yellow-300",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop&crop=center",
      liveUrl: "#",
      features: ["Case Management", "Client Portal", "Document Library", "Consultation Booking"]
    }
  ];

  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized />
      {/* Header Section */}
      <section className="pt-20 md:pt-24 pb-6 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto text-center">

          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight page-title">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">OUR</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">WORK</span>
          </h1>
          
          <div className="max-w-3xl mx-auto backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-6 md:p-8 mb-12 md:mb-16">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              See what we've built for <span className="text-cyan-300">other businesses</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-8 md:pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.title} 
                className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg hover:bg-gray-900/40 transition-all duration-300 group overflow-hidden"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent"></div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs px-2 py-1 bg-${project.color}/20 border border-${project.color}/40 text-${project.color} rounded-full font-semibold`}>
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className={`text-xl font-bold text-${project.color} tracking-wide`}>
                      {project.title}
                    </h3>
                  </div>
                </div>

                <CardContent className="p-4 md:p-5 space-y-3 md:space-y-4">
                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 tracking-wider font-semibold">KEY FEATURES</div>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.slice(0, 4).map((feature, featureIndex) => (
                        <div key={feature} className="text-xs text-gray-300 flex items-center">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${project.color} mr-2 opacity-80`}></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                      <div key={key} className="bg-gray-800/50 border border-gray-600/30 rounded p-2 text-center">
                        <div className={`text-lg font-bold text-${project.color} opacity-90`}>
                          {value}
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 tracking-wider font-semibold">TECH STACK</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={tech} 
                          className={`text-xs px-2 py-1 bg-${project.color}/10 border border-${project.color}/20 text-${project.color} opacity-80 tracking-wider rounded`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button 
                      size="sm" 
                      className={`glass-button flex-1 bg-${project.color}/20 border border-${project.color}/40 text-${project.color} hover:bg-${project.color}/30 hover:border-${project.color}/60 text-xs font-semibold transition-all duration-300`}
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      VIEW LIVE
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className={`glass-button border-${project.color}/50 text-${project.color} hover:bg-${project.color}/10 text-xs`}
                    >
                      <Code className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 font-cyber-clean">
              MEASURABLE RESULTS
            </h2>
            <p className="text-gray-300">
              Every project delivers <span className="text-cyan-400">real impact</span> for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 text-cyan-400" />,
                metric: "250%",
                label: "AVERAGE GROWTH",
                description: "Revenue increase for clients",
                color: "cyan-400"
              },
              {
                icon: <Zap className="w-8 h-8 text-yellow-400" />,
                metric: "0.6s",
                label: "LOAD TIMES",
                description: "Average page speed",
                color: "yellow-400"
              },
              {
                icon: <Code className="w-8 h-8 text-purple-400" />,
                metric: "99.9%",
                label: "UPTIME",
                description: "System reliability",
                color: "purple-400"
              }
            ].map((result, index) => (
              <Card key={index} className={`glass-card bg-${result.color}/10 border border-${result.color}/30 p-6 text-center hover:scale-105 transition-transform duration-300`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {result.icon}
                  </div>
                  <div className={`text-4xl font-bold font-cyber text-${result.color} mb-2`}>
                    {result.metric}
                  </div>
                  <div className={`text-${result.color}/80 font-cyber text-xs tracking-wider mb-1`}>
                    {result.label}
                  </div>
                  <div className="text-gray-300 text-xs">
                    {result.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center glass-card border border-cyan-400/30 p-12">
          <h2 className="text-4xl font-bold mb-6 font-cyber-clean">
            READY FOR YOUR PROJECT?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's create something <span className="text-cyan-400">extraordinary</span> for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="cyber-button glow-primary bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-8 py-4" asChild>
              <Link href="/contact">
                <ArrowRight className="w-5 h-5 mr-2" />
                START PROJECT
              </Link>
            </Button>
            <Button size="lg" className="cyber-button bg-purple-500/20 border-purple-500 text-purple-400 hover:bg-purple-500/30 font-cyber px-8 py-4" asChild>
              <Link href="/services">VIEW PACKAGES</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-cyan-400 text-lg tracking-wider mb-4">Primorpho</h3>
              <p className="text-gray-300 text-sm mb-4">Neural web solutions for the future</p>
            </div>
            
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-cyan-400 text-lg tracking-wider mb-4">Services</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Essential Presence - $3,500</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Business Engine - $6,000</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Custom Enterprise - $9,500+</Link></li>
              </ul>
            </div>
            
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-yellow-400 text-lg tracking-wider mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
                <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}