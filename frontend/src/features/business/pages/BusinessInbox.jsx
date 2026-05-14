import AppShell from "../../../components/layout/AppShell.jsx";
import ConversationList from "../../../components/chat/ConversationList.jsx";
import MessageThread from "../../../components/chat/MessageThread.jsx";
import { useParams } from "react-router-dom";

export default function BusinessInbox({ role = "business" }) {
  const { conversationId } = useParams();

  return (
    <AppShell role={role} title={role === "business" ? "Business Inbox" : "My Messages"}>
      <div className="flex h-[calc(100vh-160px)] gap-6 overflow-hidden md:h-[calc(100vh-180px)]">
        {/* Inbox Sidebar - Hidden on mobile if a conversation is selected */}
        <aside className={`w-full md:block md:w-80 lg:w-96 ${conversationId ? "hidden" : "block"}`}>
          <div className="flex h-full flex-col rounded-2xl border border-line bg-white shadow-sm overflow-hidden">
            <div className="border-b border-line bg-slate-50/50 p-4">
              <h3 className="font-bold tracking-tight text-ink">Messages</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              <ConversationList role={role} />
            </div>
          </div>
        </aside>

        {/* Chat Area - Visible on mobile if a conversation is selected */}
        <main className={`flex-1 ${conversationId ? "block" : "hidden md:block"}`}>
          {conversationId ? (
            <MessageThread conversationId={conversationId} />
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center p-8">
              <div className="h-16 w-16 rounded-full bg-slate-200 animate-bounce" />
              <h3 className="mt-4 text-lg font-bold text-slate-400">No conversation selected</h3>
              <p className="mt-1 text-sm text-slate-400">Select a message from the list to start chatting.</p>
            </div>
          )}
        </main>
      </div>
    </AppShell>
  );
}
