import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { FeaturedProducts } from "@/components/featured-products"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PromoBanner } from "@/components/promo-banner"
import { InstagramSection } from "@/components/instagram-section"
import { FloatingCart } from "@/components/floating-cart"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
        <TestimonialsSection />
        <PromoBanner />
        <InstagramSection />
      </main>
      <SiteFooter />
      <FloatingCart />
    </>
  )
}
