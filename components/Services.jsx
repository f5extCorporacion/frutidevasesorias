"use client";

import { useLanguage } from "@/context/LanguageContext";
import ElectricBorder from "@/app/efect/ElectricBorder";

export default function Services() {
  const { t } = useLanguage();
  const dirs = ["animate-fade-in-left", "animate-fade-in-right"];

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {t.services.title}
        </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                className={`card bg-base-100 shadow-xl border border-base-300 overflow-hidden ${dirs[i % 2]}`}
              >
                <figure className="h-38 bg-base-300 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <div className="badge badge-primary badge-outline mb-2">
                    0{i + 1}
                  </div>
                  <h3 className="card-title text-2xl">{s.name}</h3>
                  <p className="text-base-content/70 leading-relaxed">
                    {s.detail}
                  </p>

                  <ul className="steps steps-vertical mt-4">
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