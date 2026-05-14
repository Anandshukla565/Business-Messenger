import { Trash2, Star, User, Building2, Flag } from "lucide-react";
import AppShell from "../../../components/layout/AppShell.jsx";

const reviews = [
  { id: 1, businessName: "FitLife Gym", userName: "Alice Smith", rating: 5, comment: "Amazing service and great equipment!", date: "2h ago", flagged: false },
  { id: 2, businessName: "Zen Yoga", userName: "Unknown User", rating: 1, comment: "Fake review with bad intentions.", date: "5h ago", flagged: true },
  { id: 3, businessName: "Metro Services", userName: "Bob Jones", rating: 2, comment: "Could be better. Slow response.", date: "1d ago", flagged: false },
];

export default function AdminReviewsPage() {
  return (
    <AppShell role="admin" title="Manage Reviews">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">Monitor and moderate business reviews for quality control.</p>
          <button className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors shadow-sm">
            View Flagged Only
          </button>
        </div>

        <div className="grid gap-6">
          {reviews.map((review) => (
            <article 
              key={review.id} 
              className={`rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md ${
                review.flagged ? "border-red-200 bg-red-50/30" : "border-line"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                    <User size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-ink">{review.userName}</h4>
                      <span className="text-slate-400">•</span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Building2 size={12} />
                        {review.businessName}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"} 
                        />
                      ))}
                      <span className="ml-2 text-xs font-bold text-slate-400">{review.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button title="Flag as suspicious" className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <Flag size={18} />
                  </button>
                  <button title="Delete fake review" className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 italic">
                "{review.comment}"
              </p>
              {review.flagged && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-xs font-bold text-red-700">
                  <Flag size={14} />
                  This review has been automatically flagged as potentially fraudulent.
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
