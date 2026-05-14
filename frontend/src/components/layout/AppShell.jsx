import { useState } from "react";
import { Bell, Building2, LayoutDashboard, Menu, MessageSquare, Star, UserRound, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const roleLinks = {
  admin: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/users", label: "Users", icon: UserRound },
    { to: "/admin/businesses", label: "Businesses", icon: Building2 },
    { to: "/admin/reviews", label: "Reviews", icon: Star },
  ],
  business: [
    { to: "/business", label: "Inbox", icon: MessageSquare },
    { to: "/business/profile", label: "Profile", icon: Building2 },
    { to: "/business/notifications", label: "Alerts", icon: Bell },
  ],
  user: [
    { to: "/user", label: "Explore", icon: Building2 },
    { to: "/user/conversations", label: "Messages", icon: MessageSquare },
    { to: "/user/profile", label: "Profile", icon: UserRound },
    { to: "/user/notifications", label: "Alerts", icon: Bell },
  ],
};

export default function AppShell({ role, title, children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavContent = () => (
    <nav className="space-y-1">
      {roleLinks[role].map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-brand text-white shadow-sm" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <Icon size={18} />
            {link.label}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-panel text-ink">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white px-4 py-5 md:block shadow-sm">
        <div className="mb-8 px-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brand/80">Business Messenger</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight">{title}</h1>
        </div>
        <NavContent />
      </aside>

      {/* Mobile Sidebar (Overlay) */}
      <div 
        className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity md:hidden ${
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-white px-4 py-5 shadow-2xl transition-transform md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand/80">Business Messenger</p>
            <h1 className="mt-1 text-xl font-bold tracking-tight">{title}</h1>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="rounded-full p-1 hover:bg-slate-100">
            <X size={24} />
          </button>
        </div>
        <NavContent />
      </aside>

      {/* Main Content */}
      <main className="md:pl-64">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white/80 backdrop-blur-md px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <button 
              className="rounded-md p-1 hover:bg-slate-100 md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-bold tracking-tight">{title}</h2>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">
            <UserRound size={18} />
          </div>
        </header>
        <div className="p-4 md:p-8 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}

