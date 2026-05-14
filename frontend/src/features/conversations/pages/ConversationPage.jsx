import AppShell from "../../../components/layout/AppShell.jsx";
import MessageThread from "../../../components/chat/MessageThread.jsx";

export default function ConversationPage() {
  return (
    <AppShell role="business" title="Conversation">
      <MessageThread />
    </AppShell>
  );
}
