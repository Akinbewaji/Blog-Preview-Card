import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { lat, lng, zipCode } = await request.json();

    // Mock logic for delivery zone validation
    // In a real app, check against a polygon or radius from warehouse
    const isDeliverable = zipCode?.startsWith("9") || (lat && lng); // Mock check
    const deliveryFee = 5.99;

    return NextResponse.json({
      isDeliverable,
      deliveryFee,
      message: isDeliverable ? "Deliverable" : "Outside service area",
    });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
