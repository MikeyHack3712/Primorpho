import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, User, Award, Globe } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import profileImage from "@assets/L1000238_1752546011593.jpg";


export default function About() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      {/* Header Section */}
      <section className="pt-20 md:pt-24 pb-4 md:pb-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-8 leading-tight page-title break-words">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">MEET MIKE</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">K.J. ELIE</span>
          </h1>
          
          <div className="max-w-3xl mx-auto backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-4 md:p-6 mb-4 md:mb-8">
            <p className="text-lg md:text-xl text-readable leading-relaxed break-words">
              Founder of Primorpho | Full-Stack Engineer | <span className="text-cyan-300 font-semibold">Creative Technologist</span>
            </p>
          </div>
        </div>
      </section>

      {/* Personal Introduction Section */}
      <section className="pb-6 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-sm bg-gray-900/30 border border-cyan-300/30 rounded-lg p-6 md:p-8 mb-6 md:mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
              
              {/* Professional Photo */}
              <div className="lg:col-span-1 flex justify-center">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/20 to-purple-300/20 rounded-xl blur-lg opacity-75"></div>
                  <div className="relative overflow-hidden rounded-xl border-2 border-cyan-300/50 shadow-2xl">
                    <img 
                      src={profileImage} 
                      alt="Mike K.J. Elie - Professional headshot" 
                      className="w-64 h-64 md:w-72 md:h-72 object-cover object-center transition-all duration-500 group-hover:scale-110"
                      style={{ imageRendering: 'crisp-edges' }}
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent"></div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-cyan-300 to-purple-300 rounded-full shadow-lg">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 animate-pulse opacity-75"></div>
                  </div>
                  
                  {/* Cyberpunk accent lines */}
                  <div className="absolute top-4 left-4 w-8 h-0.5 bg-cyan-300/80"></div>
                  <div className="absolute top-4 left-4 w-0.5 h-8 bg-cyan-300/80"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-0.5 bg-purple-300/80"></div>
                  <div className="absolute bottom-4 right-4 w-0.5 h-8 bg-purple-300/80"></div>
                </div>
              </div>

              {/* Professional Description */}
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                      The Journey Begins
                    </span>
                  </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-300 to-purple-300 rounded-full mb-4 md:mb-6"></div>
                </div>

                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p className="text-base md:text-lg">
                    I grew up in <span className="text-purple-300 font-semibold">Haiti</span>, where electricity was a luxury that came and went, 
                    internet was almost non-existent, and technology felt like something from another world. While kids in other countries 
                    were growing up with computers, I was learning to make the most of what little we had.
                  </p>
                  
                  <p className="text-base md:text-lg">
                    Everything changed when I moved to the <span className="text-cyan-300 font-semibold">United States</span>. 
                    Suddenly, I had access to stable electricity, high-speed internet, and my first real computer. 
                    That's when I discovered my passion for <span className="text-yellow-300 font-semibold">coding</span>—spending countless hours 
                    teaching myself to build software and falling in love with the power of technology to solve problems.
                  </p>

                  <p className="text-base md:text-lg">
                    That hunger to learn and build eventually led me to <span className="text-cyan-300 font-semibold">Intel Corporation</span>, 
                    where I spent 6 incredible years working my way up from entry-level to senior Graphics Software Engineer. 
                    At Intel, I contributed to <span className="text-purple-300 font-semibold">performance-driven, visually complex software</span> 
                    that shipped globally, collaborating with some of the sharpest minds in tech and learning what it truly means to 
                    <span className="text-yellow-300 font-semibold">build at scale</span>.
                  </p>
                  
                  <p className="text-base md:text-lg">
                    After years of building enterprise-level software for a Fortune 500 company, I realized I wanted to bring that same 
                    level of expertise and quality to entrepreneurs and businesses who deserved more than template websites. 
                    That's when <span className="text-cyan-300 font-semibold">Primorpho</span> was born—to create websites that are more than 
                    just digital placeholders, but powerful tools that <span className="text-purple-300 font-semibold">convert, inspire, and reflect vision</span>.
                  </p>

                  <p className="text-base md:text-lg">
                    Today, I specialize in both <span className="text-purple-300 font-semibold">frontend user experiences</span> and 
                    <span className="text-yellow-300 font-semibold">robust backend architectures</span>. Whether I'm building AI-powered platforms, 
                    custom restaurant systems, or comprehensive project dashboards, I focus on 
                    <span className="text-cyan-300 font-semibold">clean, scalable code</span> with user-first design that drives real business impact.
                  </p>

                  <p className="text-base md:text-lg">
                    My approach is <span className="text-cyan-300 font-semibold">human-centered, tech-driven, and growth-focused</span>. 
                    I believe in delivering quality-driven solutions that help entrepreneurs and businesses transform their online presence 
                    into their greatest asset. Every project I take on is designed not just to look exceptional—but to 
                    <span className="text-yellow-300 font-semibold">drive real growth</span> and create lasting success.
                  </p>
                  
                  <p className="text-base md:text-lg">
                    When you work with Primorpho, you're working directly with me—<span className="text-purple-300 font-semibold">Mike K.J. Elie</span>. 
                    I bring enterprise-level experience with startup-style agility, and the personal commitment to deliver something 
                    powerful, lasting, and uniquely yours.
                  </p>
                </div>

                {/* Tech Stack Highlights */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'AI Integration'].map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 text-xs md:text-sm bg-gradient-to-r from-cyan-400/20 to-purple-400/20 
                               border border-cyan-400/30 rounded-full text-cyan-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-6 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-8">
            <div className="backdrop-blur-sm bg-gray-900/30 border border-cyan-300/20 rounded-lg p-4 md:p-6">
              <h2 className="text-cyan-300 text-lg md:text-xl tracking-wide mb-3 md:mb-4 text-subheading break-words">WHAT WE DO</h2>
              <p className="text-readable leading-relaxed text-sm md:text-base break-words">
                We build beautiful websites that turn visitors into customers. 
                Fast, easy to use, and designed to grow your business.
              </p>
            </div>

            <div className="backdrop-blur-sm bg-gray-900/30 border border-purple-300/20 rounded-lg p-4 md:p-6">
              <h2 className="text-purple-300 text-lg md:text-xl tracking-wide mb-3 md:mb-4 text-subheading break-words">HOW WE HELP</h2>
              <p className="text-readable leading-relaxed text-sm md:text-base break-words">
                We know how to build websites and get them found online. 
                From start to finish - we take care of everything for you.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 md:mb-8">
            {[
              {
                icon: <User className="w-8 h-8 text-cyan-300 opacity-80" />,
                number: "7+",
                label: "YEARS EXPERIENCE",
                description: "Building websites",
                color: "cyan-300"
              },
              {
                icon: <Award className="w-8 h-8 text-yellow-300 opacity-80" />,
                number: "100%",
                label: "COMMITMENT",
                description: "Quality guaranteed",
                color: "yellow-300"
              },
              {
                icon: <Globe className="w-8 h-8 text-purple-300 opacity-80" />,
                number: "24H",
                label: "RESPONSE TIME",
                description: "Quick communication",
                color: "purple-400"
              }
            ].map((stat, index) => (
              <Card key={index} className={`glass-card bg-${stat.color}/10 border border-${stat.color}/30 p-6 text-center hover:scale-105 transition-transform duration-300`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className={`text-4xl font-bold font-cyber text-${stat.color} mb-2`}>
                    {stat.number}
                  </div>
                  <div className={`text-${stat.color}/80 font-cyber text-xs tracking-wider mb-1`}>
                    {stat.label}
                  </div>
                  <div className="text-gray-300 text-xs">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skills Section */}
          <div className="glass-card border border-cyan-400/30 p-6 mb-12">
            <h2 className="font-cyber text-cyan-400 text-2xl tracking-wider mb-8 text-center">CORE CAPABILITIES</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "CUSTOM DEVELOPMENT", level: 95, color: "cyan-400" },
                { title: "PERFORMANCE OPTIMIZATION", level: 90, color: "purple-400" },
                { title: "SEO & MARKETING", level: 88, color: "yellow-400" },
                { title: "MOBILE RESPONSIVE", level: 98, color: "cyan-400" },
                { title: "SECURITY & MAINTENANCE", level: 92, color: "purple-400" },
                { title: "USER EXPERIENCE", level: 94, color: "yellow-400" }
              ].map((skill, index) => (
                <div key={index} className={`glass-card bg-${skill.color}/10 border border-${skill.color}/30 p-4 text-center`}>
                  <h3 className={`font-cyber text-${skill.color} text-sm tracking-wider mb-2`}>
                    {skill.title}
                  </h3>
                  <div className={`text-2xl font-bold font-cyber text-${skill.color} mb-2`}>
                    {skill.level}%
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-1">
                    <div 
                      className={`bg-${skill.color} h-1 rounded-full transition-all duration-1000`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center glass-card border border-cyan-400/30 p-12">
            <h2 className="text-4xl font-bold mb-6 font-cyber-clean">
              READY TO GET STARTED?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and create something <span className="text-cyan-400">exceptional</span> together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="cyber-button glow-primary bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-8 py-4" asChild>
                <Link href="/book-consultation">
                  <ArrowRight className="w-5 h-5 mr-2" />
                  LET'S BUILD SOMETHING EXCEPTIONAL
                </Link>
              </Button>
              <Button size="lg" className="cyber-button bg-purple-500/20 border-purple-500 text-purple-400 hover:bg-purple-500/30 font-cyber px-8 py-4" asChild>
                <Link href="/portfolio">VIEW PORTFOLIO</Link>
              </Button>
            </div>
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
                <li><Link href="/portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</Link></li>
                <li><Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}