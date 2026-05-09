import { auth } from "@/auth";
import { getDealsByCompany, type Deal } from "@/lib/hubspot";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";

const STAGE_LABELS: Record<string, string> = {
  appointmentscheduled: "Registered",
  qualifiedtobuy: "Qualified",
  presentationscheduled: "In Review",
  decisionmakerboughtin: "Decision Maker",
  contractsent: "Contract Sent",
  closedwon: "Won",
  closedlost: "Lost",
};

const STAGE_COLORS: Record<string, string> = {
  appointmentscheduled: "bg-blue-100 text-blue-700",
  qualifiedtobuy: "bg-indigo-100 text-indigo-700",
  presentationscheduled: "bg-yellow-100 text-yellow-700",
  decisionmakerboughtin: "bg-purple-100 text-purple-700",
  contractsent: "bg-orange-100 text-orange-700",
  closedwon: "bg-green-100 text-green-700",
  closedlost: "bg-red-100 text-red-700",
};

export default async function DashboardPage() {
  const session = await auth();
  const companyId = session?.user?.hubspotCompanyId;

  const deals = companyId ? await getDealsByCompany(companyId) : [];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Deals</h1>
          <p className="mt-1 text-sm text-gray-500">
            {deals.length} deal{deals.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <Link
          href="/dashboard/register"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Register a Deal
        </Link>
      </div>

      {/* Deals table */}
      {deals.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-4">
            <svg className="w-7 h-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-base font-medium text-gray-900">No deals yet</h3>
          <p className="mt-1 text-sm text-gray-500">Register your first deal to get started.</p>
          <Link
            href="/dashboard/register"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Register a deal &rarr;
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left px-6 py-3 font-medium text-gray-500">Deal Name</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Value</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Close Date</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {deals.map((deal: Deal) => (
                <tr key={deal.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-900">{deal.dealname}</td>
                  <td className="px-6 py-4 text-gray-600">{formatCurrency(deal.amount)}</td>
                  <td className="px-6 py-4 text-gray-600">{formatDate(deal.closedate)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${STAGE_COLORS[deal.dealstage] ?? "bg-gray-100 text-gray-600"}`}>
                      {STAGE_LABELS[deal.dealstage] ?? deal.dealstage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
