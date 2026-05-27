import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    name: "Bathmats",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop",
    href: "/shop?category=Bathmats",
    count: 4
  },
  {
    name: "Rugs",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&h=400&fit=crop",
    href: "/shop?category=Rugs",
    count: 8
  },
  {
    name: "Pillows",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=400&fit=crop",
    href: "/shop?category=Pillows",
    count: 12
  }
]

export function CategoriesSection() {
  return (
    <section className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated collections designed to elevate every corner of your home.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-lg aspect-[4/3]"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-xs uppercase tracking-wider text-white/70">
                  {category.count} Products
                </p>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
