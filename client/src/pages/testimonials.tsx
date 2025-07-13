import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Star, Quote, ArrowRight } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      company: "Mitchell Marketing Agency",
      role: "Founder & CEO",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "Primorpho transformed our online presence completely. The website they created not only looks stunning but has increased our lead generation by 180%. Their attention to detail and understanding of our brand was exceptional.",
      project: "Business Engine Package",
      results: "+180% leads, +94% conversion rate"
    },
    {
      id: 2,
      name: "David Chen",
      company: "TechStart Solutions",
      role: "CTO",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "Working with Primorpho was seamless from start to finish. They delivered a high-performance website that perfectly captured our vision. The technical expertise and creative design exceeded our expectations.",
      project: "Custom Enterprise Solution",
      results: "+250% user engagement, 50% faster load times"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      company: "Coastal Wellness Spa",
      role: "Owner",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "The team at Primorpho didn't just build us a website – they created a digital experience that our clients love. Booking appointments online is now effortless, and our revenue has grown significantly.",
      project: "Essential Presence Package",
      results: "+125% online bookings, +67% client retention"
    },
    {
      id: 4,
      name: "Michael Thompson",
      company: "Thompson Construction",
      role: "Managing Director",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "Professional, responsive, and results-driven. Primorpho understood our industry and created a website that showcases our work beautifully. We've seen a remarkable increase in project inquiries.",
      project: "Business Engine Package",
      results: "+156% project inquiries, +89% quote requests"
    },
    {
      id: 5,
      name: "Lisa Wang",
      company: "Artisan Coffee Roasters",
      role: "Founder",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "The e-commerce functionality they built for us is fantastic. Our online sales have tripled, and the design perfectly reflects our brand's artisanal quality. Couldn't be happier with the results.",
      project: "Custom Enterprise Solution",
      results: "+300% online sales, +145% customer satisfaction"
    },
    {
      id: 6,
      name: "Robert Johnson",
      company: "Johnson Legal Group",
      role: "Senior Partner",
      image: "/api/placeholder/80/80",
      rating: 5,
      text: "Primorpho created a professional, trustworthy website that positions our firm as the premier legal service in our area. The SEO optimization has significantly improved our online visibility.",
      project: "Business Engine Package",
      results: "+78% organic traffic, +134% consultation requests"
    }
  ];

  const averageRating = 5.0;
  const totalReviews = 47;

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              CLIENT TESTIMONIALS
            </span>
          </h1>
          <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto mb-8">
            Real feedback from businesses we've helped transform their digital presence.
          </p>
          
          {/* Rating Summary */}
          <div className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-2xl font-bold text-yellow-400">{averageRating}/5.0</div>
            <div className="text-sm text-gray-400">Based on {totalReviews} reviews</div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 p-6">
                <CardContent className="p-0">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-cyan-400/50 mb-4" />
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-readable leading-relaxed mb-6 text-lg">
                    "{testimonial.text}"
                  </p>

                  {/* Results */}
                  <div className="backdrop-blur-sm bg-gray-800/30 border border-gray-600/30 rounded-lg p-4 mb-6">
                    <div className="text-sm font-semibold text-green-400 mb-1">Results:</div>
                    <div className="text-sm text-gray-300">{testimonial.results}</div>
                  </div>

                  {/* Client Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-gray-600"></div>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-cyan-400">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                      <div className="text-sm text-purple-400">{testimonial.company}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-yellow-400 font-semibold">{testimonial.project}</div>
                    </div>
                  </div>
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
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-readable mb-6 text-lg">
              Let's create a website that drives real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20 hover:border-cyan-400/40 px-8 py-4"
                asChild
              >
                <Link href="/contact">
                  Request Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-purple-400/20 text-purple-400 hover:bg-purple-400/10 px-8 py-4"
                asChild
              >
                <Link href="/process">
                  See Our Process
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}