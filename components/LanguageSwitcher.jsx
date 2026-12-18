"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, switchLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-base-200 rounded-full p-1">
      <button
        onClick={() => switchLang("es")}
        className={`btn btn-xs rounded-full ${
          lang === "es" ? "btn-primary" : "btn-ghost"
        }`}
      >
        ES
      </button>
      <button
        onClick={() => switchLang("en")}
        className={`btn btn-xs rounded-full ${
          lang === "en" ? "btn-primary" : "btn-ghost"
        }`}
      >
        EN
      </button>
    </div>
  );
}