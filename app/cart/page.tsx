"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2, Minus, Plus, Gift, ShieldCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { useCart } from "@/context/cart-context"

const GIFT_WRAP_PRICE = 5.99
const WARRANTY_PRICE = 12.99

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    toggleGiftWrap,
    toggleWarranty,
    subtotal,
    giftWrapFee,
    warrantyFee,
    total,
  } = useCart()

  if (items.length === 0) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-screen pt-24 pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center py-16">
              <h1 className="font-serif text-3xl font-bold">Your Cart is Empty</h1>
              <p className="mt-4 text-muted-foreground">
                Looks like you haven&apos;t added any items yet.
              </p>
              <Link href="/shop">
                <Button className="mt-8 gap-2">
                  Continue Shopping
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="mt-2 text-muted-foreground">{items.length} items in your cart</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex gap-4 rounded-lg border bg-card p-4"
                >
                  {/* Image */}
                  <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-md bg-secondary">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.size && `Size: ${item.size}`}
                          {item.size && item.color && " · "}
                          {item.color && `Color: ${item.color}`}
                        </p>
                      </div>
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                    {/* Additional Fees */}
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`gift-${item.id}`}
                          checked={item.giftWrap}
                          onCheckedChange={() => toggleGiftWrap(item.id)}
                        />
                        <Label
                          htmlFor={`gift-${item.id}`}
                          className="flex items-center gap-2 text-sm font-normal cursor-pointer"
                        >
                          <Gift className="h-4 w-4 text-muted-foreground" />
                          Gift wrap (+${GIFT_WRAP_PRICE.toFixed(2)}/item)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`warranty-${item.id}`}
                          checked={item.warranty}
                          onCheckedChange={() => toggleWarranty(item.id)}
                        />
                        <Label
                          htmlFor={`warranty-${item.id}`}
                          className="flex items-center gap-2 text-sm font-normal cursor-pointer"
                        >
                          <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                          2-Year Warranty (+${WARRANTY_PRICE.toFixed(2)}/item)
                        </Label>
                      </div>
                    </div>

                    {/* Quantity & Remove */}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="rounded-lg border bg-card p-6">
                <h2 className="text-lg font-semibold">Order Summary</h2>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  {giftWrapFee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Gift Wrapping</span>
                      <span>${giftWrapFee.toFixed(2)}</span>
                    </div>
                  )}

                  {warrantyFee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Extended Warranty</span>
                      <span>${warrantyFee.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link href="/checkout" className="block mt-6">
                  <Button className="w-full gap-2" size="lg">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Secure checkout powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
