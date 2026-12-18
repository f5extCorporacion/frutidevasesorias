"use client";

import { useLanguage } from "@/context/LanguageContext";
import Topography from "@/app/efect/Topography";

export default function About() {
  const { t } = useLanguage();

  const profiles = [
    {
      img: "/services/marca.png",
      name: "Frutidev",
      role: "CEO & Software Developer",
    },
    {
      img: "/services/marca.png",
      name: "Senderiun",
      role: "Publicitario & Ventas",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 px-4 bg-base-200/50"
    >
      {/* Fondo animado */}
      <div className="absolute inset-0 z-0 [&>*]:w-full [&>*]:h-full">
        <Topography
          color="#4f7cff"
          lineCount={22}
          lineWidth={1.2}
          elevation={1}
          foreground={0.2}
          tilt={32}
          speed={0.25}
          direction="forward"
          glow={0.6}
          depthOfField={0.4}
          fog={0.35}
          hoverEffect="lift"
          clickEffect="pulse"
          majorLines
          scale={1}
          detail={0.35}
          morph={0.2}
          brightness={1}
          markers="none"
          glitch={0}
          opacity={1}
          mouseInteraction
          mouseRadius={1}
          mouseStrength={0.6}
          trail={0.3}
          parallax={0.5}
          intro
          lightMode={false}
        />
      </div>

      {/* Gradiente decorativo */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Contenido encima */}
      <div className="relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t.about.title}
          </h2>
          <p className="text-lg leading-relaxed text-base-content/80">
            {t.about.content}
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-12 grid sm:grid-cols-2 gap-8">
          {profiles.map((profile, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="avatar">
                <div className="w-28 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src={profile.img} alt={profile.name} />
                </div>
              </div>
              <h3 className="text-xl font-bold">{profile.name}</h3>
              <p className="text-sm text-base-content/70">{profile.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}