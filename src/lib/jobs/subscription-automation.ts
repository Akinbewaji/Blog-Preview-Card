import prisma from "@/lib/prisma";
import { addDays } from "date-fns";

/**
 * Skeleton for B2C Subscription Automation Job
 * To be used with Trigger.dev or Inngest
 */
export async function processUpcomingSubscriptions() {
  const twoDaysFromNow = addDays(new Date(), 2);

  // 1. Find subscriptions due in 2 days
  const subscriptions = await prisma.subscription.findMany({
    where: {
      nextDeliveryDate: {
        lte: twoDaysFromNow,
      },
      status: "active",
    },
    include: {
      items: true,
      user: true,
    },
  });

  for (const sub of subscriptions) {
    // 2. Create delivery order record
    await prisma.deliveryOrder.create({
      data: {
        order: {
          create: {
            userId: sub.userId,
            orderType: "RETAIL",
            status: "APPROVED", // Subscriptions are pre-approved
            totalAmount: 0, // Should calculate based on items
          }
        },
        scheduledDate: sub.nextDeliveryDate,
      }
    });

    // 3. Send reminder email
    // await sendEmail(sub.user.email, "Upcoming Beverage Delivery", ...);

    // 4. Update next delivery date
    let nextDate = sub.nextDeliveryDate;
    if (sub.frequency === "WEEKLY") nextDate = addDays(nextDate, 7);
    if (sub.frequency === "BI_WEEKLY") nextDate = addDays(nextDate, 14);
    if (sub.frequency === "MONTHLY") nextDate = addDays(nextDate, 30);

    await prisma.subscription.update({
      where: { id: sub.id },
      data: { nextDeliveryDate: nextDate },
    });
  }

  return subscriptions.length;
}
