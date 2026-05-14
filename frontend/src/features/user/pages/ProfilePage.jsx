import { Building2, Camera, Mail, Shield, UserRound } from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";

export default function ProfilePage({ role = "user" }) {
  const isBusiness = role === "business";

  return (
    <AppShell role={role} title="Account Settings">
      <div className="max-w-4xl space-y-8">
        {/* Profile Header */}
        <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="relative">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                {isBusiness ? <Building2 size={64} /> : <UserRound size={64} />}
              </div>
              <button className="absolute -bottom-2 -right-2 rounded-full border border-line bg-white p-2 shadow-md hover:bg-slate-50 transition-colors">
                <Camera size={18} className="text-slate-600" />
              </button>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                {isBusiness ? "Northstar Supplies" : "John Doe"}
              </h2>
              <p className="text-sm font-medium text-slate-500">
                {isBusiness ? "Premium Business Account" : "Platform User"}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
                <span className="flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">
                  <Shield size={12} />
                  Verified
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  <Mail size={12} />
                  {isBusiness ? "contact@northstar.com" : "john@example.com"}
                </span>
              </div>
            </div>
            <button className="rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand/90 transition-colors">
              Edit Profile
            </button>
          </div>
        </section>

        {/* Detailed Info */}
        <div className="grid gap-8 md:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                <p className="mt-1 font-medium text-ink">{isBusiness ? "Northstar Supplies" : "John Doe"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                <p className="mt-1 font-medium text-ink">{isBusiness ? "contact@northstar.com" : "john@example.com"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</label>
                <p className="mt-1 font-medium text-ink">San Francisco, CA</p>
              </div>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight">Security</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-ink">Password</p>
                  <p className="text-xs text-slate-500">Last changed 3 months ago</p>
                </div>
                <button className="text-sm font-bold text-brand hover:underline">Change</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-ink">Two-Factor Auth</p>
                  <p className="text-xs text-slate-500">Enabled for extra security</p>
                </div>
                <div className="h-5 w-10 rounded-full bg-brand p-1">
                  <div className="h-3 w-3 translate-x-5 rounded-full bg-white transition-transform" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
