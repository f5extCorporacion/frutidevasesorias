"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Topography from "@/app/efect/Topography";

export default function Hero() {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section
      className="relative overflow-hidden min-h-[100svh] flex items-center justify-center px-4 py-20 md:py-36"
    >
      {/* Fondo animado: simplificado en móvil */}
      <div className="absolute inset-0 z-0 [&>*]:w-full [&>*]:h-full">
        <Topography
          color="#4f7cff"
          lineCount={isMobile ? 10 : 22}
          lineWidth={isMobile ? 1 : 1.2}
          elevation={1}
          foreground={0.2}
          tilt={32}
          speed={isMobile ? 0.12 : 0.25}
          direction="forward"
          glow={isMobile ? 0.3 : 0.6}
          depthOfField={isMobile ? 0 : 0.4}
          fog={isMobile ? 0 : 0.35}
          hoverEffect={isMobile ? "none" : "lift"}
          clickEffect={isMobile ? "none" : "pulse"}
          majorLines={!isMobile}
          scale={1}
          detail={isMobile ? 0.15 : 0.35}
          morph={isMobile ? 0 : 0.2}
          brightness={1}
          markers="none"
          glitch={0}
          opacity={1}
          mouseInteraction={!isMobile}
          mouseRadius={1}
          mouseStrength={isMobile ? 0 : 0.6}
          trail={isMobile ? 0 : 0.3}
          parallax={isMobile ? 0 : 0.5}
          intro={!isMobile}
          lightMode={false}
        />
      </div>

      {/* Gradiente decorativo */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Contenido encima, centrado */}
      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6">
          {t.hero.title}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto mb-8 sm:mb-10">
          {t.hero.subtitle}
        </p>
        <a
          href="#contact"
          className="btn btn-primary btn-lg rounded-full px-8 sm:px-10 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {t.hero.cta}
        </a>
      </div>
    </section>
  );
}