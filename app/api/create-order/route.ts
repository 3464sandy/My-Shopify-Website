import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

// Razorpay API credentials - these should be set in environment variables
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_demo"
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "demo_secret"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, items, customer } = body

    // Convert amount to paisa (Razorpay expects amount in smallest currency unit)
    const amountInPaisa = Math.round(amount * 100)

    // Create order with Razorpay
    const auth = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString("base64")

    // If using test mode without real credentials, return a mock order
    if (RAZORPAY_KEY_ID === "rzp_test_demo") {
      return NextResponse.json({
        id: `order_${crypto.randomBytes(12).toString("hex")}`,
        amount: amountInPaisa,
        currency: "INR",
        status: "created",
      })
    }

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        amount: amountInPaisa,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          customer_email: customer.email,
          customer_name: `${customer.firstName} ${customer.lastName}`,
          items_count: items.length.toString(),
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Razorpay order creation failed:", error)
      return NextResponse.json(
        { error: "Failed to create order" },
        { status: 500 }
      )
    }

    const order = await response.json()

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status,
    })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
