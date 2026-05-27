import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingCart } from "@/components/floating-cart"

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 pb-16">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px]">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&h=800&fit=crop"
            alt="LUXE showroom"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Our Story
              </h1>
              <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
                Crafting beautiful spaces, one thoughtful piece at a time.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                  We believe your home should tell your story
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Founded in 2020, LUXE was born from a simple belief: everyone deserves a space 
                  that reflects their unique personality and brings joy to everyday moments. We 
                  curate exceptional home goods from artisans and designers around the world, 
                  focusing on quality, sustainability, and timeless design.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Each piece in our collection is carefully selected to meet our high standards 
                  for craftsmanship and aesthetics. We work directly with makers who share our 
                  commitment to responsible production and fair labor practices.
                </p>
              </div>
              <div className="relative aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=800&fit=crop"
                  alt="Artisan crafting"
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Our Values
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                These principles guide everything we do, from product selection to customer service.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="mt-6 text-lg font-semibold">Quality First</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Every product meets our rigorous standards for materials, construction, and longevity.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mt-6 text-lg font-semibold">Sustainability</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We prioritize eco-friendly materials and work with makers who share our environmental values.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="mt-6 text-lg font-semibold">Community</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We support local artisans and donate a portion of profits to housing nonprofits.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to transform your space?
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
                Browse our curated collection and find pieces that speak to your style.
              </p>
              <Link href="/shop">
                <Button size="lg" variant="secondary" className="mt-8 gap-2">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingCart />
    </>
  )
}
