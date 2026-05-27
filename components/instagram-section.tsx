import Link from "next/link"
import Image from "next/image"

const instagramPosts = [
  { id: 1, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop" },
  { id: 2, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop" },
  { id: 3, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop" },
  { id: 4, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=300&h=300&fit=crop" },
  { id: 5, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=300&h=300&fit=crop" },
  { id: 6, image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=300&h=300&fit=crop" },
]

export function InstagramSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Seeing is believing
          </h2>
          <p className="mt-4 text-muted-foreground">
            Follow us on Instagram to stay up to date on promotions and limited edition releases
          </p>
          <p className="mt-2 text-sm font-medium">
            Follow us{" "}
            <Link href="#" className="text-accent hover:underline">
              @luxestudios
            </Link>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-4">
          {instagramPosts.map((post) => (
            <Link
              key={post.id}
              href="#"
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={post.image}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 640px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
