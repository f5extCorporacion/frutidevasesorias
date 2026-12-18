"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ChatWidget() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-4 w-80 card bg-base-100 shadow-2xl border border-base-300 animate-chat-pop">
          <div className="card-body p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-sm">FrutiBot</span>
              <button
                onClick={() => setOpen(false)}
                className="btn btn-xs btn-circle btn-ghost"
              >
                ✕
              </button>
            </div>
            <div className="bg-base-200 rounded-lg p-3 text-sm">
              {t.chat.greeting}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="btn btn-primary btn-circle btn-lg shadow-xl transition-transform duration-200 hover:scale-110 active:scale-90"
      >
        💬
      </button>
    </div>
  );
}