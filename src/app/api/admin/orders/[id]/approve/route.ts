import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { UserRole } from "@prisma/client";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await auth();
  if (session?.user?.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: { include: { variant: true } }, user: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // 1. Create Stripe Invoice (Mocked logic)
    const stripeInvoiceId = `in_${Math.random().toString(36).substring(7)}`;
    const stripeInvoiceUrl = `https://stripe.com/invoice/${stripeInvoiceId}`;

    // 2. Update Order Status
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status: "APPROVED",
        stripeInvoiceId,
        stripeInvoiceUrl,
        paymentDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Net 30
      },
    });

    // 3. Send Email via Resend (Skeleton)
    // await resend.emails.send({ ... });

    return NextResponse.json(updatedOrder);
  } catch (error) {
    return NextResponse.json({ error: "Approval failed" }, { status: 500 });
  }
}
