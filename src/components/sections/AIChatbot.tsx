"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const botData: Record<string, string> = {
  "skills": "Zeyad specializes in Android Native (Kotlin, Jetpack Compose, XML) and Flutter (Dart). He also knows MVVM, Clean Architecture, REST APIs, Firebase, SQLite, Git, and GitHub.",
  "projects": "Zeyad's featured project is TO EGY — a tourism guide app for Egypt built with Android Native, Kotlin, and Jetpack Compose during DEPI. He also built e-commerce and task management apps.",
  "experience": "Zeyad worked as a Freelance Mobile Developer at El-Harefa Company, building and improving mobile applications.",
  "education": "Zeyad is a second-year student at Lotus University (Minya). He studied Android Native at DEPI and is currently studying Flutter at NTI.",
  "contact": "You can reach Zeyad at zeyadragabzaki@gmail.com, on LinkedIn at linkedin.com/in/zeyadragabzaki, or on GitHub at github.com/zeyadragabzaki-droid.",
  "android": "Zeyad is highly skilled in Android Native development using Kotlin, Jetpack Compose, and XML. He learned through DEPI and built the TO EGY tourism app as his graduation project.",
  "flutter": "Zeyad is currently studying Flutter at NTI. He builds cross-platform mobile apps using Flutter and Dart with modern UI patterns.",
  "about": "Zeyad Ragab Zaki is a passionate Mobile Application Developer from Egypt, specializing in Android Native and Flutter. He's a second-year CS student who loves building modern, scalable mobile apps.",
  "to egy": "TO EGY is a tourism guide app helping users explore restaurants, beaches, museums, historical places, airports, and hotels in Egypt. Built with Android Native, Kotlin, Jetpack Compose, and REST APIs.",
};

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(botData)) {
    if (lower.includes(key)) return value;
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hello! 👋 I'm Zeyad's AI assistant. Ask me about his skills, projects, experience, education, or how to contact him!";
  }
  return "I can answer questions about Zeyad's skills, projects, experience, education, and contact details. Try asking about any of those topics!";
}

interface Message {
  role: "user" | "bot";
  text: string;
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Message[]>([
    { role: "bot", text: "Hi! 👋 I'm Zeyad's AI assistant. Ask me anything about his skills, projects, or experience!" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMsgs((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMsgs((prev) => [...prev, { role: "bot", text: getBotReply(userMsg) }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.5, type: "spring" }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 left-8 z-50 w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:bg-primary-light transition-all duration-300"
        aria-label="AI Chatbot"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-26 left-8 z-50 w-[360px] max-h-[500px] glass-strong rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-border/50"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-border/30 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Zeyad&apos;s AI Assistant</h4>
                <p className="text-xs text-muted">Ask about skills, projects & more</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[340px]">
              {msgs.map((m, i) => (
                <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "bot" && (
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-white rounded-br-md"
                      : "bg-card border border-border/50 text-foreground rounded-bl-md"
                  }`}>
                    {m.text}
                  </div>
                  {m.role === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border/30">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about skills, projects..."
                  className="flex-1 bg-background border border-border/50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted/50"
                />
                <button
                  onClick={handleSend}
                  className="p-2.5 rounded-xl bg-primary text-white hover:bg-primary-light transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
