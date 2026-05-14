import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

export default function MessageThread({ conversationId }) {
  const [messages, setMessages] = useState([
    { id: 1, sender: "user", body: "Hello, I need help with my order.", time: "10:00 AM" },
    { id: 2, sender: "business", body: "Of course. Can you share your order number?", time: "10:01 AM" },
    { id: 3, sender: "user", body: "It is BM-1042.", time: "10:02 AM" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      sender: "user", // Should be dynamic
      body: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setInputValue("");
  };

  return (
    <section className="flex h-[calc(100vh-140px)] flex-col rounded-xl border border-line bg-white shadow-sm overflow-hidden md:h-[calc(100vh-180px)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-slate-50/50">
        <div>
          <h3 className="font-bold tracking-tight">Conversation</h3>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Support Thread</p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto p-4 scroll-smooth"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col ${message.sender === "business" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                message.sender === "business"
                  ? "bg-brand text-white rounded-br-none"
                  : "bg-slate-100 text-ink rounded-bl-none"
              }`}
            >
              {message.body}
            </div>
            <span className="mt-1 px-1 text-[10px] text-slate-400 font-medium">{message.time}</span>
          </div>
        ))}
      </div>

      <form 
        onSubmit={handleSend}
        className="flex gap-2 border-t border-line bg-slate-50/50 p-4"
      >
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all shadow-inner"
          placeholder="Type your message..."
        />
        <button 
          type="submit"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white hover:bg-brand/90 transition-colors shadow-md"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  );
}
