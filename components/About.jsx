"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Topography from "@/app/efect/Topography";

export default function About() {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const profiles = [
    {
      img: "/services/marca.jpg",
      name: "Frutidev",
      role: "CEO & Software Developer",
    },
    {
      img: "/services/marca.jpg",
      name: "Senderiun",
      role: "Publicitario & Ventas",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-20 px-4 bg-base-200/50"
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

      {/* Contenido encima */}
      <div className="relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 px-2">
            {t.about.title}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-base-content/80">
            {t.about.content}
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {profiles.map((profile, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="avatar">
                <div className="w-24 sm:w-28 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden">
                  <img
                    src={profile.img}
                    alt={profile.name}
                    width={112}
                    height={112}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-bold">{profile.name}</h3>
              <p className="text-sm text-base-content/70">{profile.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}