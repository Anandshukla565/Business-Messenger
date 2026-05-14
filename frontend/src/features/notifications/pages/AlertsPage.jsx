import { Bell, Info, MessageSquare, ShieldAlert } from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";

const alerts = [
  {
    id: 1,
    type: "message",
    title: "New Message",
    description: "You have a new message from Bright Studio regarding your request.",
    time: "5 minutes ago",
    icon: MessageSquare,
    color: "bg-blue-500",
    unread: true,
  },
  {
    id: 2,
    type: "security",
    title: "Security Update",
    description: "Your password was successfully updated.",
    time: "2 hours ago",
    icon: ShieldAlert,
    color: "bg-amber-500",
    unread: false,
  },
  {
    id: 3,
    type: "info",
    title: "System Maintenance",
    description: "The platform will be down for maintenance on Sunday at 2 AM UTC.",
    time: "1 day ago",
    icon: Info,
    color: "bg-slate-500",
    unread: false,
  },
];

export default function AlertsPage({ role = "user" }) {
  return (
    <AppShell role={role} title="Notifications">
      <div className="max-w-3xl space-y-4">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">Stay updated with your latest activities.</p>
          <button className="text-sm font-bold text-brand hover:underline">Mark all as read</button>
        </div>

        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <article 
              key={alert.id}
              className={`flex gap-4 rounded-2xl border p-4 transition-all hover:shadow-md ${
                alert.unread ? "border-brand/30 bg-brand/5" : "border-line bg-white"
              }`}
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${alert.color}`}>
                <Icon size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold tracking-tight text-ink">{alert.title}</h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{alert.time}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{alert.description}</p>
                <div className="mt-3 flex gap-2">
                  <button className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-ink border border-line hover:bg-slate-50 transition-colors shadow-sm">
                    Dismiss
                  </button>
                  {alert.type === "message" && (
                    <button className="rounded-lg bg-brand px-3 py-1 text-xs font-bold text-white hover:bg-brand/90 transition-colors shadow-sm">
                      View Message
                    </button>
                  )}
                </div>
              </div>
              {alert.unread && (
                <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
              )}
            </article>
          );
        })}

        {alerts.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 py-16 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Bell size={40} />
            </div>
            <h3 className="text-xl font-bold text-ink">All caught up!</h3>
            <p className="mt-1 text-slate-500">You don't have any new notifications at the moment.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
