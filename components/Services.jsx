"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import ElectricBorder from "@/app/efect/ElectricBorder";

export default function Services() {
  const { t } = useLanguage();
  const dirs = ["animate-fade-in-left", "animate-fade-in-right"];

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 767px)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section id="services" className="py-16 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-2">
          {t.services.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {t.services.items.map((s, i) => {
            const card = (
              <div
                className={`card bg-base-100 shadow-xl border overflow-hidden transition-all duration-300 ${
                  // Móvil: borde neón rojo + feedback táctil
                  "border-red-500/70 shadow-[0_0_12px_rgba(239,68,68,0.55),0_0_28px_rgba(239,68,68,0.25)] active:scale-[0.98] active:shadow-[0_0_18px_rgba(239,68,68,0.85),0_0_40px_rgba(239,68,68,0.45)]"
                } ${
                  // Desktop: hover clásico (el borde neón se sobreescribe con el de ElectricBorder)
                  "md:border-base-300 md:shadow-xl md:hover:-translate-y-1 md:hover:border-primary/50 md:hover:shadow-2xl"
                } ${"md:" + dirs[i % 2]}`}
              >
                <figure className="aspect-[16/10] w-full bg-base-300 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 md:group-hover:scale-105"
                  />
                </figure>

                <div className="card-body p-4 sm:p-6">
                  <div className="badge badge-primary badge-outline mb-2">
                    0{i + 1}
                  </div>
                  <h3 className="card-title text-lg sm:text-2xl">
                    {s.name}
                  </h3>
                  <p className="text-sm sm:text-base text-base-content/70 leading-relaxed">
                    {s.detail}
                  </p>

                  {/* Móvil: lista simple */}
                  <ul className="mt-4 space-y-2 md:hidden">
                    {s.features.map((f, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-base-content/80"
                      >
                        <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Desktop: steps vertical de daisyUI */}
                  <ul className="steps steps-vertical mt-4 hidden md:block w-full">
                    {s.features.map((f, j) => (
                      <li
                        key={j}
                        className={`step ${
                          j === s.features.length - 1 ? "" : "step-primary"
                        } text-sm`}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );

            if (isMobile) {
              return (
                <div key={i} className="rounded-3xl overflow-hidden">
                  {card}
                </div>
              );
            }

            return (
              <ElectricBorder
                key={i}
                color="#373838"
                speed={1}
                chaos={0.5}
                spread={0.6}
                strands={3}
                thickness={1.5}
                borderRadius={24}
              >
                {card}
              </ElectricBorder>
            );
          })}
        </div>
      </div>
    </section>
  );
}