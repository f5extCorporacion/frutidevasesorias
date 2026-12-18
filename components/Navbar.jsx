"use client";

import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-base-300">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl font-bold tracking-tight">
          FRUTI<span className="text-primary">DEV</span>
        </a>
      </div>
      <div className="navbar-center hidden md:flex gap-2">
        <a href="#cases" className="btn btn-ghost btn-sm">{t.nav.cases}</a>
        <a href="#services" className="btn btn-ghost btn-sm">{t.nav.services}</a>
        <a href="#about" className="btn btn-ghost btn-sm">{t.nav.about}</a>
        <a href="#contact" className="btn btn-ghost btn-sm">{t.nav.contact}</a>
      </div>
      <div className="navbar-end gap-2">
        <LanguageSwitcher />
      </div>
    </nav>
  );
}