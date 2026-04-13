import prisma from "./prisma";
import { CustomerType } from "@prisma/client";

export async function getApplicablePrice(
  variantId: string,
  quantity: number,
  customerType: CustomerType = CustomerType.RETAIL
) {
  const variant = await prisma.productVariant.findUnique({
    where: { id: variantId },
    include: {
      wholesaleTiers: {
        orderBy: {
          minQuantity: "asc",
        },
      },
    },
  });

  if (!variant) {
    throw new Error("Variant not found");
  }

  if (customerType === CustomerType.RETAIL) {
    return variant.price;
  }

  // Wholesale pricing logic
  const applicableTier = [...variant.wholesaleTiers]
    .reverse()
    .find((tier) => quantity >= tier.minQuantity);

  if (applicableTier) {
    return applicableTier.pricePerUnit;
  }

  // Fallback to retail price if no tiers matched for wholesale
  return variant.price;
}
