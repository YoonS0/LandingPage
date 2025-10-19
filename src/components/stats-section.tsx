"use client"

import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    number: "10K+",
    label: "Active Users",
    description: "Growing community of data professionals"
  },
  {
    number: "99.9%",
    label: "Uptime",
    description: "Reliable service you can count on"
  },
  {
    number: "50M+",
    label: "Data Points",
    description: "Processed every single day"
  },
  {
    number: "150+",
    label: "Integrations",
    description: "Connect with your favorite tools"
  }
]

export function StatsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Trusted by industry leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform powers data-driven decisions for companies of all sizes around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-8 pb-8">
                <div className="text-5xl sm:text-6xl font-bold text-primary mb-4">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-foreground mb-2">
                  {stat.label}
                </div>
                <div className="text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

