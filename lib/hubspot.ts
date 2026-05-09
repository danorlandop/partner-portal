// ─── DUMMY DATA MODE ───────────────────────────────────────────────
// All HubSpot calls are mocked. Swap these out for real API calls
// once you're ready to connect your HubSpot account.

export type Deal = {
  id: string;
  dealname: string;
  amount: string;
  closedate: string;
  dealstage: string;
  description: string;
};

// Any email is treated as a valid partner in dummy mode
export async function isPartnerEmail(_email: string): Promise<boolean> {
  return true;
}

const DUMMY_DEALS: Deal[] = [
  {
    id: "1",
    dealname: "Acme Corp - SOC 2 Compliance",
    amount: "24000",
    closedate: "2026-07-15",
    dealstage: "appointmentscheduled",
    description: "Initial deal registered via partner portal",
  },
  {
    id: "2",
    dealname: "Globex - Risk Management",
    amount: "18500",
    closedate: "2026-08-01",
    dealstage: "qualifiedtobuy",
    description: "Qualified lead from partner referral",
  },
  {
    id: "3",
    dealname: "Initech - Vendor Risk",
    amount: "32000",
    closedate: "2026-06-30",
    dealstage: "closedwon",
    description: "Closed deal — vendor risk management suite",
  },
];

// In-memory store for deals created during the session
const sessionDeals: Deal[] = [];

export async function getDealsByCompany(_companyId: string): Promise<Deal[]> {
  return [...DUMMY_DEALS, ...sessionDeals];
}

export async function createDeal(params: {
  dealname: string;
  contactName: string;
  contactEmail: string;
  companyName: string;
  amount: string;
  closedate: string;
  product: string;
  notes: string;
  hubspotCompanyId?: string;
  hubspotContactId?: string;
}): Promise<Deal> {
  const newDeal: Deal = {
    id: String(Date.now()),
    dealname: params.dealname,
    amount: params.amount,
    closedate: params.closedate,
    dealstage: "appointmentscheduled",
    description: `Contact: ${params.contactName} (${params.contactEmail}) | Company: ${params.companyName} | Product: ${params.product} | Notes: ${params.notes}`,
  };

  sessionDeals.push(newDeal);

  console.log("[DUMMY] Deal created:", newDeal);
  return newDeal;
}
