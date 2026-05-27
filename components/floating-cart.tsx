"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"

export function FloatingCart() {
  const { totalItems, total } = useCart()

  if (totalItems === 0) return null

  return (
    <Link href="/cart">
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-lg transition-transform hover:scale-105">
        <div className="relative">
          <ShoppingBag className="h-5 w-5" />
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
            {totalItems}
          </span>
        </div>
        <span className="font-medium">${total.toFixed(2)}</span>
      </div>
    </Link>
  )
}
