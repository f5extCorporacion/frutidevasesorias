"use client";

import { useLanguage } from "@/context/LanguageContext";
import ElectricBorder from "@/app/efect/ElectricBorder";

export default function Services() {
  const { t } = useLanguage();
  const dirs = ["animate-fade-in-left", "animate-fade-in-right"];

  return (
    <section id="services" className="py-16 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-2">
          {t.services.title}
        </h2>

        {/* 1 col móvil, 2 sm, 3 lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {t.services.items.map((s, i) => (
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
              <div
                className={`card bg-base-100 shadow-xl border border-base-300 overflow-hidden ${
                  // Animación solo en desktop (md+), en móvil se desactiva
                  "md:" + dirs[i % 2]
                }`}
              >
                {/* Imagen con aspecto fijo en vez de h-38 rígido */}
                <figure className="aspect-[16/10] w-full bg-base-300 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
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

                  {/* En móvil: lista simple. En sm+: steps vertical */}
                  <ul className="mt-4 space-y-2 sm:hidden">
                    {s.features.map((f, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-base-content/80"
                      >
                        <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="steps steps-vertical mt-4 hidden sm:flex">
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
            </ElectricBorder>
          ))}
        </div>
      </div>
    </section>
  );
}