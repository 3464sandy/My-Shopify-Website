import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "demo_secret"
const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customer,
      items,
      total,
    } = body

    // Verify payment signature (skip for demo mode)
    if (RAZORPAY_KEY_SECRET !== "demo_secret") {
      const expectedSignature = crypto
        .createHmac("sha256", RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex")

      if (expectedSignature !== razorpay_signature) {
        return NextResponse.json(
          { error: "Invalid payment signature" },
          { status: 400 }
        )
      }
    }

    // Send data to Google Sheets (if webhook URL is configured)
    if (GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        const orderData = {
          order_id: razorpay_order_id || `demo_${Date.now()}`,
          payment_id: razorpay_payment_id || `demo_payment_${Date.now()}`,
          customer_name: `${customer.firstName} ${customer.lastName}`,
          customer_email: customer.email,
          customer_phone: customer.phone,
          shipping_address: `${customer.address}, ${customer.city}, ${customer.state} ${customer.zipCode}`,
          items: items.map((item: any) => `${item.name} (${item.quantity}x)`).join(", "),
          total: total.toFixed(2),
          timestamp: new Date().toISOString(),
        }

        await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        })
      } catch (sheetError) {
        console.error("Failed to update Google Sheet:", sheetError)
        // Don't fail the payment verification if sheet update fails
      }
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully",
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
    })
  } catch (error) {
    console.error("Error verifying payment:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
