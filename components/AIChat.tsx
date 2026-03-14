"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const MOCK_RESPONSES: Record<string, string> = {
  hello: "Hello! I'm the Kodemy AI Assistant. How can I help you today? I can help you find courses, explain concepts, or answer questions about programming and tech.",
  hi: "Hi there! Welcome to Kodemy. What would you like to learn today?",
  course: "We have 10 expert courses covering TypeScript, DevOps, SQL, Python, React, Machine Learning, Data Structures, Web Development, and Computer Science. Browse our courses page to find the perfect fit!",
  typescript: "Our TypeScript Masterclass by Sarah Johnson is perfect for you! It covers advanced TypeScript concepts, type system, and best practices. Over 125K students have enrolled. Check it out on our courses page!",
  python: "We offer 'Python for Data Science' and 'Introduction to Computer Science in Python' - both highly rated. The Data Science course is great for analytics and ML, while CS50 covers fundamentals.",
  react: "Our React.js Complete Guide by Jessica Martinez has a 4.9 rating! It covers hooks, state management, and building modern React apps. Over 178K students have enrolled.",
  price: "Our courses range from free to $64.99. Many have discounts - check the course cards for current prices. CS50: Introduction to Computer Science is completely free!",
  cart: "To add courses to your cart, click 'Add to Cart' on any course card. Then visit the cart to review and purchase. You need to be signed in to complete a purchase.",
  sign: "Sign up for a free account to access all features. After signing up, you'll be redirected to sign in. Once signed in, you can add courses to your cart and start learning!",
  help: "I can help you with: finding courses, understanding topics, pricing, cart and checkout, or any questions about Kodemy. Just ask!",
  default:
    "Thanks for your message! I'm here to help with course recommendations, learning advice, or any questions about Kodemy. Try asking about specific topics like 'TypeScript', 'Python', or 'React' courses!",
};

function getResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase().trim();
  const words = lower.split(/\s+/);

  for (const [key, response] of Object.entries(MOCK_RESPONSES)) {
    if (key === "default") continue;
    if (lower.includes(key) || words.some((w) => w.includes(key))) {
      return response;
    }
  }

  return MOCK_RESPONSES.default;
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChat({ isOpen, onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content:
        "Hi! I'm the Kodemy AI Assistant. Ask me about courses, pricing, or anything else. How can I help you?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 500 + Math.random() * 500);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed bottom-4 right-4 z-50 flex h-[500px] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:bottom-6 sm:right-6">
        <div className="flex items-center justify-between border-b border-slate-200 bg-indigo-600 px-4 py-3">
          <h3 className="font-semibold text-white">Kodemy AI Assistant</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Close chat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-4 flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="mb-4 flex justify-start">
              <div className="rounded-2xl bg-slate-100 px-4 py-2">
                <span className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500" />
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 p-4"
        >
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about courses, pricing..."
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
