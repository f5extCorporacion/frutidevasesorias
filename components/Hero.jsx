"use client";

import { useLanguage } from "@/context/LanguageContext";
import NeonGlyphs from "@/app/efect/NeonGlyphs";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center px-4 py-24 md:py-36">
      {/* Fondo animado: ocupa toda la sección */}
      <div className="absolute inset-0 z-0">
        <NeonGlyphs
          colors={["#a6f3fa", "#ea6fe0", "#6fd6f7", "#d351b6", "#5aaef0"]}
          cellSize={16}
          depth={12}
          tilt={25}
          turn={0}
          perspective={60}
          sway={0.5}
          density={0.1}
          speed={0.15}
          trails={0.25}
          glow={0.75}
          scramble={0.5}
          fade={0.75}
          aberration={0.5}
          mouseInteraction
          burstOnClick
          characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!"
          rotation={0}
          flicker={0.5}
          brightness={1}
          variation={0}
          opacity={1}
          intro
          lightMode={false}
        />
      </div>

      {/* Gradiente decorativo */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Contenido encima, centrado */}
      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          {t.hero.title}
        </h1>
        <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto mb-10">
          {t.hero.subtitle}
        </p>
        <a
          href="#contact"
          className="btn btn-primary btn-lg rounded-full px-10 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {t.hero.cta}
        </a>
      </div>
    </section>
  );
}