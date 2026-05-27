import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&h=800&fit=crop"
          alt="Cozy bedroom with LUXE products"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl text-center mx-auto">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Escape reality without leaving your bedroom
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Create your personal sanctuary with our curated collection of bedroom essentials. 
            Free shipping on orders over $100.
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="mt-8 gap-2">
              Explore LUXE
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
