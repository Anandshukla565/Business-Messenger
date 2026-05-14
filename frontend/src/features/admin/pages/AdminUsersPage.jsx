import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle,
  KeyRound,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";
import { deleteUser, getAdminUsers, resetUserPassword, updateUserStatus } from "../adminApi.js";

const filters = ["ALL", "ACTIVE", "SUSPENDED", "DELETED"];

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}

function statusClass(status) {
  if (status === "ACTIVE") return "bg-green-50 text-green-700 ring-green-200";
  if (status === "SUSPENDED") return "bg-red-50 text-red-700 ring-red-200";
  return "bg-slate-100 text-slate-600 ring-slate-200";
}

function roleClass(role) {
  if (role === "ADMIN") return "bg-slate-900 text-white";
  if (role === "BUSINESS") return "bg-indigo-50 text-indigo-700";
  return "bg-blue-50 text-blue-700";
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await getAdminUsers());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        !normalizedQuery ||
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery);
      const matchesFilter = filter === "ALL" || user.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [users, query, filter]);

  const runAction = async (action, successMessage) => {
    setNotice(null);
    setError(null);
    try {
      await action();
      await loadUsers();
      setNotice(successMessage);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AppShell role="admin" title="Manage Users">
      <div className="space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="search"
              placeholder="Search by name or email"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-md border border-line bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-brand"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-md border px-3 py-2 text-xs font-bold transition-colors ${
                  filter === item ? "border-brand bg-brand text-white" : "border-line bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {notice && (
          <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <CheckCircle size={18} />
            {notice}
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}. Sign in as admin and refresh this page.
          </div>
        )}

        <section className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="border-b border-line bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-xs font-bold uppercase text-slate-500">Name</th>
                  <th className="px-5 py-3 text-xs font-bold uppercase text-slate-500">Email</th>
                  <th className="px-5 py-3 text-xs font-bold uppercase text-slate-500">Status</th>
                  <th className="px-5 py-3 text-xs font-bold uppercase text-slate-500">Joined</th>
                  <th className="px-5 py-3 text-right text-xs font-bold uppercase text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="font-bold text-ink">{user.name}</div>
                      <span className={`mt-1 inline-flex rounded px-2 py-1 text-[11px] font-bold ${roleClass(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{user.email}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${statusClass(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{formatDate(user.joined)}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          title="Verify user"
                          onClick={() => runAction(() => updateUserStatus(user.id, "ACTIVE"), "User verified.")}
                          className="rounded-md p-2 text-slate-500 hover:bg-green-50 hover:text-green-700"
                        >
                          <UserCheck size={17} />
                        </button>
                        <button
                          title={user.status === "SUSPENDED" ? "Unban user" : "Ban user"}
                          onClick={() =>
                            runAction(
                              () => updateUserStatus(user.id, user.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED"),
                              user.status === "SUSPENDED" ? "User unbanned." : "User banned."
                            )
                          }
                          className="rounded-md p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700"
                        >
                          {user.status === "SUSPENDED" ? <ShieldCheck size={17} /> : <UserX size={17} />}
                        </button>
                        <button
                          title="Reset password to password123"
                          onClick={() => runAction(() => resetUserPassword(user.id), "Password reset to password123.")}
                          className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <KeyRound size={17} />
                        </button>
                        <button
                          title="Delete account"
                          onClick={() => runAction(() => deleteUser(user.id), "Account marked deleted.")}
                          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-5 py-10 text-center text-sm font-medium text-slate-500">
                      No users match the current filters.
                    </td>
                  </tr>
                )}

                {loading && (
                  <tr>
                    <td colSpan="5" className="px-5 py-10 text-center text-sm font-medium text-slate-500">
                      Loading users...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
