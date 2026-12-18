"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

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

  // Cerrar con tecla Escape (por si acaso)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (e) => {
      e.preventDefault();
      setSelected(null);
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, []);

  return (
    <section
      id="cases"
      className="relative overflow-hidden py-16 sm:py-20 px-4 bg-base-200/50"
    >
      {/* Gradiente decorativo */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Contenido encima */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-2">
          {t.cases.title}
        </h2>

        {/* Grid: 1 col en móvil, 2 en sm, 3 en md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {t.cases.items.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelected(item)}
              className="card bg-base-100 shadow-lg cursor-pointer border border-base-300 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Imagen: altura adaptativa, no fija */}
              <figure className="aspect-[16/10] w-full bg-base-300 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.company}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="card-body p-4 sm:p-6">
                <h3 className="card-title text-base sm:text-lg">
                  {item.company}
                </h3>
                <p className="text-sm text-base-content/60 line-clamp-2">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal mejorado para móvil */}
        <dialog
          ref={dialogRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box w-full max-w-2xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6 rounded-t-2xl sm:rounded-2xl">
            <button
              onClick={() => setSelected(null)}
              aria-label="Cerrar"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 z-10"
            >
              ✕
            </button>

            {selected && (
              <>
                {/* Imagen responsiva: no se recorta en móvil */}
                <div className="w-full aspect-[16/10] sm:aspect-video bg-base-300 rounded-lg overflow-hidden mb-4">
                  <img
                    src={selected.image}
                    alt={selected.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="font-bold text-lg sm:text-xl mb-2 pr-8">
                  {selected.company}
                </h3>
                <p className="text-sm sm:text-base text-base-content/80 italic leading-relaxed">
                  "{selected.testimonial}"
                </p>
              </>
            )}
          </div>

          {/* Backdrop: cierra al tocar fuera */}
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setSelected(null)}>close</button>
          </form>
        </dialog>
      </div>
    </section>
  );
}