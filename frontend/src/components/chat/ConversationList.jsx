import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MessageSquare } from "lucide-react";

export default function ConversationList({ role }) {
  const navigate = useNavigate();
  const { conversationId } = useParams();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock fetch for now, will connect to API later
    setTimeout(() => {
      setConversations([
        { id: "1", participantName: "Northstar Supplies", lastMessage: "Can you share your order number?", time: "2m ago", unread: 1 },
        { id: "2", participantName: "Bright Studio", lastMessage: "Thanks for the feedback!", time: "1h ago", unread: 0 },
      ]);
      setLoading(false);
    }, 500);
  }, [role]);

  if (loading) return <div className="animate-pulse space-y-4 p-4">
    {[1, 2, 3].map(i => <div key={i} className="h-16 rounded-md bg-slate-100" />)}
  </div>;

  return (
    <div className="flex flex-col gap-2">
      {conversations.map((conv) => (
        <button
          key={conv.id}
          onClick={() => navigate(`/${role}/conversations/${conv.id}`)}
          className={`flex items-start gap-3 rounded-lg border p-3 text-left transition-all ${
            conversationId === conv.id 
              ? "border-brand bg-brand/5 shadow-sm" 
              : "border-transparent hover:bg-slate-50"
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <MessageSquare size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <h4 className="truncate font-semibold text-ink">{conv.participantName}</h4>
              <span className="text-[10px] text-slate-400">{conv.time}</span>
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-500">{conv.lastMessage}</p>
          </div>
          {conv.unread > 0 && (
            <div className="h-2 w-2 shrink-0 rounded-full bg-brand" />
          )}
        </button>
      ))}
    </div>
  );
}
