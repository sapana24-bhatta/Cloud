import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Users, Target, Heart, Award } from "lucide-react"

const values = [
  {
    icon: Users,
    title: "People First",
    description: "We believe in putting people at the center of everything we do, from our team to our clients.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every project, pushing boundaries to deliver exceptional results.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our passion for innovation drives us to create solutions that make a real difference.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "We operate with complete transparency and honesty in all our business relationships.",
  },
]

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "150+", label: "Happy Clients" },
  { value: "99%", label: "Client Satisfaction" },
]

export default function AboutPage() {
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

          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              About Us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-balance leading-tight mb-8">
              We&apos;re building the future of digital experiences
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Founded in 2014, Elevate has grown from a small design studio to a full-service digital agency. We combine creativity, strategy, and technology to help businesses thrive in an increasingly digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl lg:text-5xl tracking-tight text-foreground mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight mb-6">
                From humble beginnings to industry leaders
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  What started as a passion project in a small apartment has evolved into one of the most respected digital agencies in the industry. Our journey has been defined by our commitment to excellence and our dedication to our clients&apos; success.
                </p>
                <p>
                  Today, we work with Fortune 500 companies and innovative startups alike, bringing the same level of dedication and creativity to every project. Our diverse team of strategists, designers, and developers work together to create solutions that drive real business results.
                </p>
                <p>
                  We believe that great design has the power to transform businesses and improve lives. That belief continues to guide everything we do.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-muted rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <span className="font-serif text-6xl lg:text-8xl text-accent/30">E</span>
                  <p className="mt-4 text-muted-foreground">Elevating businesses since 2014</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Our Values
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
              The principles that guide us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="h-14 w-14 rounded-xl bg-muted flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight mb-6">
              Want to work with us?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We&apos;re always looking for talented individuals and exciting projects. Get in touch to start a conversation.
            </p>
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
