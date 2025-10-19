"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechCorp",
    content: "StatsAI has completely transformed how we analyze our business data. The insights we've gained have directly contributed to a 40% increase in revenue.",
    avatar: "SJ",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Data Analyst",
    company: "DataFlow Inc",
    content: "The real-time analytics capabilities are incredible. We can now make decisions based on live data instead of waiting for weekly reports.",
    avatar: "MC",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "GrowthCo",
    content: "The custom dashboards are exactly what we needed. Our team can now track KPIs in real-time and adjust strategies on the fly.",
    avatar: "ER",
    rating: 5
  },
  {
    name: "David Kim",
    role: "CTO",
    company: "InnovateLab",
    content: "The AI-powered insights have uncovered patterns we never would have found manually. It's like having a data scientist on our team 24/7.",
    avatar: "DK",
    rating: 5
  },
  {
    name: "Lisa Wang",
    role: "Operations Manager",
    company: "ScaleUp",
    content: "Integration was seamless with our existing systems. The support team was incredibly helpful throughout the entire process.",
    avatar: "LW",
    rating: 5
  },
  {
    name: "James Wilson",
    role: "Founder",
    company: "StartupXYZ",
    content: "StatsAI helped us understand our user behavior patterns better than any other tool. It's been a game-changer for our growth strategy.",
    avatar: "JW",
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            What our customers say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of businesses that trust StatsAI to power their data-driven decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                
                <blockquote className="text-foreground mb-6 italic">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="flex items-center">
                  <Avatar className="mr-4">
                    <AvatarImage src="" />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

