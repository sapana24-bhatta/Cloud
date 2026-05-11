import { Lightbulb, Zap, Shield, BarChart3 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Lightbulb,
    title: "Innovative Strategy",
    description: "We develop forward-thinking strategies that position your business ahead of the competition.",
    number: "01",
  },
  {
    icon: Zap,
    title: "Rapid Execution",
    description: "Our agile approach ensures quick turnaround without compromising on quality or attention to detail.",
    number: "02",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security measures protect your data while ensuring 99.9% uptime guarantee.",
    number: "03",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Results",
    description: "Make informed decisions with comprehensive analytics and actionable insights at your fingertips.",
    number: "04",
  },
]

export function Features() {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 lg:mb-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-balance">
            A global approach for a future-proof model
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature) => (
            <Card 
              key={feature.title} 
              className="group relative bg-background border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg"
            >
              <CardContent className="p-8 lg:p-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center transition-colors group-hover:bg-accent/10">
                    <feature.icon className="h-6 w-6 text-foreground transition-colors group-hover:text-accent" />
                  </div>
                  <span className="font-serif text-4xl lg:text-5xl text-muted-foreground/30 font-light">
                    {feature.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
