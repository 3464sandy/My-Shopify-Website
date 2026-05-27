"use client"

import { useState } from "react"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Star, Minus, Plus, ShoppingBag, Heart, Truck, Shield, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingCart } from "@/components/floating-cart"
import { useCart } from "@/context/cart-context"
import { getProductById, products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { toast } from "sonner"

export default function ProductPage() {
  const params = useParams()
  const product = getProductById(params.id as string)
  const { addItem } = useCart()

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "")
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || "")
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-screen pt-24 pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold">Product not found</h1>
          </div>
        </main>
        <SiteFooter />
      </>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        color: selectedColor,
      })
    }
    toast.success(`${quantity} x ${product.name} added to cart`)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Product Details */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {discount && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    -{discount}%
                  </Badge>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square overflow-hidden rounded-lg ${
                        selectedImage === index ? "ring-2 ring-primary" : ""
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-amber-500 text-amber-500"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-center gap-3">
                  <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Options */}
              <div className="mt-8 space-y-6">
                {/* Size */}
                <div>
                  <Label className="text-sm font-medium">Size</Label>
                  <RadioGroup
                    value={selectedSize}
                    onValueChange={setSelectedSize}
                    className="mt-3 flex flex-wrap gap-3"
                  >
                    {product.sizes.map((size) => (
                      <div key={size}>
                        <RadioGroupItem
                          value={size}
                          id={`size-${size}`}
                          className="sr-only peer"
                        />
                        <Label
                          htmlFor={`size-${size}`}
                          className="flex h-10 min-w-[60px] cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-medium peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground hover:bg-secondary transition-colors"
                        >
                          {size}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Color */}
                {product.colors.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium">
                      Color: <span className="font-normal">{selectedColor}</span>
                    </Label>
                    <RadioGroup
                      value={selectedColor}
                      onValueChange={setSelectedColor}
                      className="mt-3 flex flex-wrap gap-3"
                    >
                      {product.colors.map((color) => (
                        <div key={color.name}>
                          <RadioGroupItem
                            value={color.name}
                            id={`color-${color.name}`}
                            className="sr-only peer"
                          />
                          <Label
                            htmlFor={`color-${color.name}`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 peer-data-[state=checked]:border-primary"
                          >
                            <span
                              className="h-7 w-7 rounded-full border"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span className="sr-only">{color.name}</span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <Label className="text-sm font-medium">Quantity</Label>
                  <div className="mt-3 flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
                <Button size="lg" variant="outline" aria-label="Add to wishlist">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-8">
                <div className="flex flex-col items-center text-center gap-2">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Warranty Available</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <RotateCcw className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">30-Day Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Details
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Reviews ({product.reviews})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6">
                <p className="text-muted-foreground leading-relaxed max-w-3xl">
                  {product.description}
                </p>
              </TabsContent>
              <TabsContent value="details" className="mt-6">
                <ul className="space-y-2 text-muted-foreground max-w-3xl">
                  <li>Category: {product.category}</li>
                  <li>Available Sizes: {product.sizes.join(", ")}</li>
                  <li>Available Colors: {product.colors.map((c) => c.name).join(", ")}</li>
                  <li>In Stock: {product.inStock ? "Yes" : "No"}</li>
                </ul>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <p className="text-muted-foreground">
                  Customer reviews coming soon. This product has {product.reviews} reviews with an
                  average rating of {product.rating} stars.
                </p>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="font-serif text-2xl font-bold tracking-tight">
                You May Also Like
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      <FloatingCart />
    </>
  )
}
