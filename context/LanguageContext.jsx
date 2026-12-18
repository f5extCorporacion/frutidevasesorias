"use client";

import { createContext, useContext, useState, useEffect } from "react";
import es from "@/i18n/es.json";
import en from "@/i18n/en.json";

const translations = { es, en };
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("es");

  useEffect(() => {
    const saved = localStorage.getItem("frutidev-lang");
    if (saved === "es" || saved === "en") setLang(saved);
  }, []);

  const switchLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem("frutidev-lang", newLang);
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}