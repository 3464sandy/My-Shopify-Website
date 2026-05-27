"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingCart } from "@/components/floating-cart"
import { ProductCard } from "@/components/product-card"
import { products, categories, priceRanges, filterProducts } from "@/lib/products"

export default function ShopPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = useMemo(() => {
    const priceRange = priceRanges[selectedPriceRange]
    return filterProducts(selectedCategory, priceRange, searchQuery)
  }, [selectedCategory, selectedPriceRange, searchQuery])

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts]
    switch (sortBy) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price)
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price)
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating)
      default:
        return sorted
    }
  }, [filteredProducts, sortBy])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedPriceRange(0)
    setSortBy("featured")
  }

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || selectedPriceRange !== 0

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Shop All Products
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Discover our complete collection of premium home goods and lifestyle products.
            </p>
          </div>

          {/* Search & Filters Bar */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                aria-label="Search products"
              />
            </div>

            <div className="flex items-center gap-4">
              {/* Sort - Desktop */}
              <div className="hidden sm:block">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filter Sheet - Mobile */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="gap-2 sm:hidden">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    {/* Mobile Category Filter */}
                    <div>
                      <Label className="text-sm font-medium">Category</Label>
                      <RadioGroup
                        value={selectedCategory}
                        onValueChange={setSelectedCategory}
                        className="mt-3 space-y-2"
                      >
                        {categories.map((cat) => (
                          <div key={cat.value} className="flex items-center gap-2">
                            <RadioGroupItem value={cat.value} id={`mobile-cat-${cat.value}`} />
                            <Label htmlFor={`mobile-cat-${cat.value}`} className="font-normal">
                              {cat.name}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Mobile Price Filter */}
                    <div>
                      <Label className="text-sm font-medium">Price Range</Label>
                      <RadioGroup
                        value={selectedPriceRange.toString()}
                        onValueChange={(v) => setSelectedPriceRange(parseInt(v))}
                        className="mt-3 space-y-2"
                      >
                        {priceRanges.map((range, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <RadioGroupItem value={index.toString()} id={`mobile-price-${index}`} />
                            <Label htmlFor={`mobile-price-${index}`} className="font-normal">
                              {range.name}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Mobile Sort */}
                    <div>
                      <Label className="text-sm font-medium">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="mt-2 w-full">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="featured">Featured</SelectItem>
                          <SelectItem value="price-asc">Price: Low to High</SelectItem>
                          <SelectItem value="price-desc">Price: High to Low</SelectItem>
                          <SelectItem value="rating">Highest Rated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Desktop Filters */}
          <div className="mt-6 hidden sm:flex sm:items-center sm:gap-4 flex-wrap">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.value}
                  variant={selectedCategory === cat.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  {cat.name}
                </Button>
              ))}
            </div>

            {/* Price Filter */}
            <Select
              value={selectedPriceRange.toString()}
              onValueChange={(v) => setSelectedPriceRange(parseInt(v))}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Price" />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map((range, index) => (
                  <SelectItem key={index} value={index.toString()}>
                    {range.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
                <X className="h-4 w-4" />
                Clear
              </Button>
            )}
          </div>

          {/* Results Count */}
          <div className="mt-6 text-sm text-muted-foreground">
            Showing {sortedProducts.length} of {products.length} products
          </div>

          {/* Products Grid */}
          {sortedProducts.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-16 text-center">
              <p className="text-lg font-medium">No products found</p>
              <p className="mt-2 text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
              <Button variant="outline" onClick={clearFilters} className="mt-4">
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      <FloatingCart />
    </>
  )
}
