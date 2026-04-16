import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Secure webhook verification would normally happen here (e.g., verifying MoMo signature or VietQR payload)
    console.log("Received Payment Webhook:", body);

    const { orderId, amount, status, signature } = body;

    // Simulate database lookup and status update
    // e.g. await db.update(orders).set({ paymentStatus: 'PAID' }).where(eq(orders.id, orderId));

    if (status === "success") {
      return NextResponse.json({ message: "Webhook processed successfully", orderId });
    } else {
      return NextResponse.json({ message: "Payment failed event recorded", orderId });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid webhook payload" }, { status: 400 });
  }
}
