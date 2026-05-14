import { Building2, ChevronRight, Star } from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";
import { useNavigate } from "react-router-dom";

const businesses = [
  { id: 1, name: "Northstar Supplies", category: "Hardware", rating: 4.8 },
  { id: 2, name: "Bright Studio", category: "Design", rating: 4.9 },
  { id: 3, name: "Metro Services", category: "Consulting", rating: 4.5 },
];

export default function UserHome() {
  const navigate = useNavigate();

  return (
    <AppShell role="user" title="Explore Businesses">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {businesses.map((business) => (
          <article 
            key={business.id} 
            className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm transition-all hover:border-brand/50 hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Building2 size={24} />
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                  <Star size={14} fill="currentColor" />
                  {business.rating}
                </div>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">{business.name}</h3>
              <p className="mt-1 text-sm font-medium text-slate-400">{business.category}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Connect with {business.name} for support and services.
              </p>
            </div>
            <button 
              onClick={() => navigate(`/user/conversations/new?businessId=${business.id}`)}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-brand"
            >
              Message
              <ChevronRight size={16} />
            </button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
