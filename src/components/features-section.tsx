"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Real-time Analytics",
    description: "Get instant insights with our powerful real-time data processing engine that updates every second.",
    badge: "Popular",
    icon: "📊"
  },
  {
    title: "AI-Powered Insights",
    description: "Leverage machine learning algorithms to discover hidden patterns and trends in your data.",
    badge: "New",
    icon: "🤖"
  },
  {
    title: "Custom Dashboards",
    description: "Build beautiful, interactive dashboards tailored to your specific business needs and KPIs.",
    badge: "Pro",
    icon: "📈"
  },
  {
    title: "Data Integration",
    description: "Connect seamlessly with 100+ data sources including databases, APIs, and cloud services.",
    badge: "Enterprise",
    icon: "🔗"
  },
  {
    title: "Advanced Security",
    description: "Enterprise-grade security with end-to-end encryption, SSO, and compliance certifications.",
    badge: "Secure",
    icon: "🔒"
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock support from our expert team to help you get the most out of StatsAI.",
    badge: "Support",
    icon: "💬"
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Everything you need to make data-driven decisions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful analytics tools designed to transform your raw data into actionable insights that drive business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="text-4xl mb-2">{feature.icon}</div>
                  <Badge variant={feature.badge === "Popular" ? "default" : "secondary"}>
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

