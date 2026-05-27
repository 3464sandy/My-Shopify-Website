"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  size?: string
  color?: string
  giftWrap?: boolean
  warranty?: boolean
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  toggleGiftWrap: (id: string) => void
  toggleWarranty: (id: string) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
  giftWrapFee: number
  warrantyFee: number
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const GIFT_WRAP_PRICE = 5.99
const WARRANTY_PRICE = 12.99

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existingItem = prev.find(
        (i) => i.id === item.id && i.size === item.size && i.color === item.color
      )
      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantity: 1, giftWrap: false, warranty: false }]
    })
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    )
  }, [])

  const toggleGiftWrap = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, giftWrap: !i.giftWrap } : i))
    )
  }, [])

  const toggleWarranty = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, warranty: !i.warranty } : i))
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
  
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  
  const giftWrapFee = items.reduce(
    (acc, item) => acc + (item.giftWrap ? GIFT_WRAP_PRICE * item.quantity : 0),
    0
  )
  
  const warrantyFee = items.reduce(
    (acc, item) => acc + (item.warranty ? WARRANTY_PRICE * item.quantity : 0),
    0
  )
  
  const total = subtotal + giftWrapFee + warrantyFee

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        toggleGiftWrap,
        toggleWarranty,
        clearCart,
        totalItems,
        subtotal,
        giftWrapFee,
        warrantyFee,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
