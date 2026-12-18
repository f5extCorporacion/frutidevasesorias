"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import NeonGlyphs from "@/app/efect/NeonGlyphs";

export default function SuccessCases() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [selected]);

  return (
    <section id="cases" className="relative overflow-hidden py-20 px-4 bg-base-200/50">
      {/* Fondo animado */}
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

      {/* Contenido encima */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {t.cases.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {t.cases.items.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelected(item)}
              className="card bg-base-100 shadow-lg cursor-pointer border border-base-300 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
            >
              <figure className="h-48 bg-base-300 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.company}
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-lg">{item.company}</h3>
                <p className="text-sm text-base-content/60">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>

        <dialog ref={dialogRef} className="modal">
          <div className="modal-box max-w-2xl">
            <button
              onClick={() => setSelected(null)}
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </button>
            {selected && (
              <>
                <img
                  src={selected.image}
                  alt={selected.company}
                  className="w-full h-56 object-cover rounded-lg mb-4"
                />
                <h3 className="font-bold text-xl mb-2">{selected.company}</h3>
                <p className="text-base-content/80 italic">
                  "{selected.testimonial}"
                </p>
              </>
            )}
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setSelected(null)}>close</button>
          </form>
        </dialog>
      </div>
    </section>
  );
}