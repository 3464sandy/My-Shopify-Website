import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&h=1080&fit=crop"
          alt="Modern living room with curated decor"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            New Collection
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            Curated comfort for modern living
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Discover our handpicked selection of premium home goods and lifestyle products. 
            Thoughtfully designed pieces that transform your space into a sanctuary.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline">
                Our Story
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
