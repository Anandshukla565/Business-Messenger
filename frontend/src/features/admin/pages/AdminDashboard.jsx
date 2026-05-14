import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  BarChart3,
  Building2,
  DollarSign,
  MessageSquare,
  ShieldCheck,
  Ticket,
  TrendingUp,
  Users,
} from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";
import { getAdminDashboard } from "../adminApi.js";

const emptyDashboard = {
  totalUsers: 0,
  totalBusinesses: 0,
  totalAgents: 0,
  activeChats: 0,
  revenue: 0,
  openTickets: 0,
  dailyGrowth: 0,
  systemStatus: "Checking",
  userGrowth: [],
  revenueGraph: [],
  activeSessions: [],
  ticketAnalytics: [],
};

const statConfig = [
  { key: "totalUsers", label: "Total Users", icon: Users, tone: "text-blue-700", formatter: numberValue },
  { key: "totalBusinesses", label: "Total Businesses", icon: Building2, tone: "text-teal-700", formatter: numberValue },
  { key: "totalAgents", label: "Total Agents", icon: ShieldCheck, tone: "text-indigo-700", formatter: numberValue },
  { key: "activeChats", label: "Active Chats", icon: MessageSquare, tone: "text-emerald-700", formatter: numberValue },
  { key: "revenue", label: "Revenue", icon: DollarSign, tone: "text-slate-700", formatter: currencyValue },
  { key: "openTickets", label: "Open Tickets", icon: Ticket, tone: "text-amber-700", formatter: numberValue },
  { key: "dailyGrowth", label: "Daily Growth", icon: TrendingUp, tone: "text-green-700", formatter: numberValue },
  { key: "systemStatus", label: "System Status", icon: Activity, tone: "text-cyan-700", formatter: textValue },
];

function numberValue(value) {
  return Number(value ?? 0).toLocaleString();
}

function currencyValue(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value ?? 0);
}

function textValue(value) {
  return value ?? "Unknown";
}

function MiniBarChart({ title, icon: Icon, data }) {
  const max = Math.max(1, ...data.map((item) => Number(item.value) || 0));

  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-bold text-ink">{title}</h3>
        <Icon className="text-slate-400" size={18} />
      </div>
      <div className="space-y-3">
        {(data.length ? data : [{ label: "No data", value: 0 }]).slice(0, 6).map((item) => (
          <div key={item.label} className="grid grid-cols-[88px_1fr_48px] items-center gap-3 text-sm">
            <span className="truncate text-slate-500">{item.label}</span>
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-brand" style={{ width: `${Math.max(4, (Number(item.value) / max) * 100)}%` }} />
            </div>
            <span className="text-right font-semibold text-ink">{numberValue(item.value)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(emptyDashboard);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    getAdminDashboard()
      .then((data) => {
        if (active) setDashboard({ ...emptyDashboard, ...data });
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <AppShell role="admin" title="Admin Dashboard">
      {error && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          <AlertCircle size={18} />
          {error}. Sign in as admin and refresh this page.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon;
          return (
            <section key={stat.key} className="rounded-lg border border-line bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className={`rounded-md bg-slate-50 p-2 ${stat.tone}`}>
                  <Icon size={20} />
                </div>
                <span className="text-xs font-semibold text-slate-400">{loading ? "Loading" : "Live"}</span>
              </div>
              <p className="mt-4 text-2xl font-bold text-ink">{stat.formatter(dashboard[stat.key])}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
            </section>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <MiniBarChart title="User Growth" icon={TrendingUp} data={dashboard.userGrowth} />
        <MiniBarChart title="Revenue Graph" icon={DollarSign} data={dashboard.revenueGraph} />
        <MiniBarChart title="Active Sessions" icon={BarChart3} data={dashboard.activeSessions} />
        <MiniBarChart title="Ticket Analytics" icon={Ticket} data={dashboard.ticketAnalytics} />
      </div>
    </AppShell>
  );
}
