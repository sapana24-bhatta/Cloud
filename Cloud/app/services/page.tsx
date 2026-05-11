import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Palette, Code, TrendingUp, Megaphone, Settings, Headphones } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Brand Design",
    description: "Create a memorable brand identity that resonates with your audience. We craft logos, color palettes, typography, and comprehensive brand guidelines.",
    features: ["Logo Design", "Visual Identity", "Brand Guidelines", "Print Materials"],
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build fast, scalable, and beautiful websites that drive results. From simple landing pages to complex web applications.",
    features: ["Custom Websites", "E-commerce", "Web Applications", "CMS Integration"],
  },
  {
    icon: TrendingUp,
    title: "Digital Strategy",
    description: "Develop data-driven strategies that align with your business goals and maximize your digital presence.",
    features: ["Market Research", "Competitive Analysis", "Growth Planning", "KPI Tracking"],
  },
  {
    icon: Megaphone,
    title: "Marketing",
    description: "Reach your target audience with precision through our comprehensive digital marketing services.",
    features: ["SEO Optimization", "Content Marketing", "Social Media", "PPC Campaigns"],
  },
  {
    icon: Settings,
    title: "Product Design",
    description: "Design intuitive and engaging digital products that users love. From concept to launch and beyond.",
    features: ["UX Research", "UI Design", "Prototyping", "User Testing"],
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    description: "Keep your digital assets running smoothly with our ongoing support and maintenance services.",
    features: ["24/7 Monitoring", "Security Updates", "Performance Optimization", "Technical Support"],
  },
]

const process = [
  { step: "01", title: "Discovery", description: "We start by understanding your business, goals, and challenges through in-depth research and consultation." },
  { step: "02", title: "Strategy", description: "Based on our findings, we develop a comprehensive strategy tailored to your specific needs and objectives." },
  { step: "03", title: "Design & Build", description: "Our team brings your vision to life with beautiful design and robust development." },
  { step: "04", title: "Launch & Support", description: "We ensure a smooth launch and provide ongoing support to keep everything running perfectly." },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-foreground">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Our Services
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-balance leading-tight mb-8">
              Comprehensive solutions for your digital needs
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              From strategy to execution, we offer a full range of services to help your business grow and succeed in the digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32 bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <Card 
                key={service.title} 
                className="group relative bg-background border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg"
              >
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center mb-6 transition-colors group-hover:bg-accent/10">
                    <service.icon className="h-6 w-6 text-foreground transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16 lg:mb-20">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Our Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-balance">
              How we bring your vision to life
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                <span className="font-serif text-6xl text-muted-foreground/20 mb-4 block">
                  {item.step}
                </span>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
                {index < process.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-8 -right-4 h-6 w-6 text-muted-foreground/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight mb-6">
              Ready to get started?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Let&apos;s discuss your project and find the perfect solution for your needs.
            </p>
            <Button asChild size="lg" className="rounded-full px-8 group">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
