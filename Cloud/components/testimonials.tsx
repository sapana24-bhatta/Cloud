import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Working with Elevate transformed our entire digital presence. Their attention to detail and strategic approach exceeded all expectations.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    initials: "SC",
  },
  {
    quote: "The team at Elevate delivered exceptional results in record time. Our conversion rates have increased by 150% since the redesign.",
    author: "Marcus Johnson",
    role: "Marketing Director, GrowthLab",
    initials: "MJ",
  },
  {
    quote: "Professional, creative, and incredibly responsive. Elevate understood our vision and brought it to life beautifully.",
    author: "Emily Rodriguez",
    role: "Founder, Artisan Studio",
    initials: "ER",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 lg:mb-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
            Client Stories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-balance">
            What our clients say about us
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group relative bg-card border-border transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-accent/30 mb-6" />
                <blockquote className="text-foreground leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-sm font-semibold text-muted-foreground">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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
