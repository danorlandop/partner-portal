import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createDeal } from "@/lib/hubspot";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { dealname, contactName, contactEmail, companyName, amount, closedate, product, notes } = body;

  if (!dealname || !contactName || !contactEmail || !amount || !closedate) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const deal = await createDeal({
      dealname,
      contactName,
      contactEmail,
      companyName,
      amount,
      closedate,
      product,
      notes,
      hubspotCompanyId: session.user.hubspotCompanyId,
      hubspotContactId: session.user.hubspotContactId,
    });
    return NextResponse.json({ success: true, dealId: deal.id });
  } catch (err) {
    console.error("Deal creation failed:", err);
    return NextResponse.json({ error: "Failed to create deal in HubSpot" }, { status: 500 });
  }
}
