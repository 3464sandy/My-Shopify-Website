import Image from "next/image"

const testimonials = [
  {
    quote: "The quality exceeded my expectations. Every piece feels thoughtfully crafted and adds such warmth to my home.",
    author: "Sarah M.",
    role: "Interior Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
  },
  {
    quote: "Finally found a store that values sustainability without compromising on style. Absolutely beautiful products.",
    author: "James L.",
    role: "Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  },
  {
    quote: "The customer service is exceptional. They helped me curate the perfect collection for my new apartment.",
    author: "Emily R.",
    role: "Homeowner",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Recognition
          </p>
          <blockquote className="mt-6 font-serif text-2xl italic text-foreground sm:text-3xl max-w-3xl mx-auto text-pretty">
            &quot;Playful, vibrant, and bizarrely compelling.&quot;
          </blockquote>
          <p className="mt-4 font-semibold">t-mag</p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-lg bg-card p-6 shadow-sm"
            >
              <blockquote className="text-muted-foreground leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
