import { Check, X, Building2, Search, ExternalLink } from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";

const businesses = [
  { id: 1, name: "FitLife Gym", owner: "Sarah Miller", status: "Pending", category: "Fitness" },
  { id: 2, name: "Zen Yoga", owner: "David Chen", status: "Active", category: "Wellness" },
  { id: 3, name: "Power Supplements", owner: "Mark Ross", status: "Pending", category: "Nutrition" },
];

export default function AdminBusinessesPage() {
  return (
    <AppShell role="admin" title="Manage Businesses">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search businesses..." 
              className="w-full rounded-xl border border-line bg-white pl-10 pr-4 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="flex gap-2">
            <button className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-slate-50 transition-colors">
              Filter: Pending
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-line">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Business</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-right">Approval</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {businesses.map((biz) => (
                <tr key={biz.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-ink">{biz.name}</div>
                        <div className="text-xs text-slate-500">Owner: {biz.owner}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-600">{biz.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                      biz.status === "Active" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    }`}>
                      {biz.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button title="View Details" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 transition-colors">
                        <ExternalLink size={18} />
                      </button>
                      {biz.status === "Pending" && (
                        <>
                          <button title="Approve" className="rounded-lg bg-green-500 p-2 text-white hover:bg-green-600 shadow-sm transition-colors">
                            <Check size={18} />
                          </button>
                          <button title="Reject" className="rounded-lg bg-red-500 p-2 text-white hover:bg-red-600 shadow-sm transition-colors">
                            <X size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
