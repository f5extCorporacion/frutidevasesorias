"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const ctx = useLanguage() || {};
  // Soporta tanto t() como objeto directo { contact, footer }
  const t = typeof ctx.t === "function" ? ctx.t : null;
  const tr = ctx.t && typeof ctx.t === "object" ? ctx.t : ctx.translations || {};
  const contact = (t ? t("contact") : tr.contact) || {};
  const footer = (t ? t("footer") : tr.footer) || {};

  const whatsappNumber = "573022130374";
  const whatsappMessage =
    contact.whatsapp?.message ||
    "Hola 👋, quiero agendar una cita de asesoría gratuita.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapSrc =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127485.64!2d-76.5320!3d3.4516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCali%2C%20Colombia!5e0!3m2!1ses!2sco!4v1700000000000";

  const details = [
    {
      icon: "📍",
      text: contact.location?.address || "Cali, Colombia",
    },
    {
      icon: "🕒",
      text: contact.schedule || "Lun - Vie · 8:00 AM - 6:00 PM",
    },
    {
      icon: "✉️",
      text: contact.email || "contacto@frutidev.com",
      href: `mailto:${contact.email || "contacto@frutidev.com"}`,
    },
  ];

  return (
    <>
      {/* ================= CONTACTO ================= */}
      <section
        id="contact"
        className="relative bg-gradient-to-br from-emerald-50 via-white to-cyan-50 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="card lg:card-side bg-base-100 shadow-2xl border border-base-200 rounded-3xl overflow-hidden">
            {/* ---------- Izquierda: info ---------- */}
            <div className="card-body lg:w-1/2 p-8 sm:p-10 gap-4">
              <div className="badge badge-success badge-outline font-semibold uppercase tracking-wide">
                {contact.cta || "Asesoría Gratuita"}
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content leading-tight">
                {contact.title || "Contacto"}
              </h2>

              <p className="text-base-content/70 text-lg">
                {contact.note || "Escríbenos y agenda una cita."}
              </p>

              <ul className="mt-2 space-y-3">
                {details.map((d, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-base-content/90"
                  >
                    <span className="grid place-items-center w-9 h-9 rounded-full bg-success/10 text-success text-lg">
                      {d.icon}
                    </span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="link link-hover font-medium text-success"
                      >
                        {d.text}
                      </a>
                    ) : (
                      <span className="font-medium">{d.text}</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="card-actions mt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-lg rounded-xl shadow-lg shadow-success/30 gap-2 normal-case"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="currentColor"
                  >
                    <path d="M20.5 3.5A11 11 0 0 0 3.6 17.3L2 22l4.8-1.6A11 11 0 1 0 20.5 3.5ZM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.9.9-2.7-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4s-.5-1.3-.7-1.7-.3-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4 4.5 4.5 0 0 0 2.8.6 2.4 2.4 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.3Z" />
                  </svg>
                  {contact.whatsapp?.label || "Pedir cita por WhatsApp"}
                </a>
              </div>
            </div>

            {/* ---------- Derecha: logo + mapa ---------- */}
            <div className="lg:w-1/2 bg-base-200/50 p-6 sm:p-8 flex flex-col gap-4">
              {/* Logo */}
              <div className="rounded-2xl bg-base-100 border border-base-300 shadow-sm flex items-center justify-center p-6 min-h-[110px]">
                <img
                  src={contact.logo?.src || "/assets/logo-frutidev.png"}
                  alt={contact.logo?.alt || "Logo Frutidev"}
                  className="max-h-20 w-auto object-contain"
                />
              </div>

              {/* Mapa */}
              <div className="rounded-2xl overflow-hidden border border-base-300 shadow-sm aspect-[16/10] bg-base-100">
                <iframe
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación Cali, Colombia"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer footer-center bg-neutral text-neutral-content p-6">
        <aside className="max-w-6xl w-full flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm">
            {footer.copyright ||
              "© 2025 Frutidev. Todos los derechos reservados."}
          </p>
          <p className="text-sm flex items-center gap-1">
            <strong className="text-neutral-content">Creado por Frutidev</strong>
            <span>·</span>
            <span className="text-success text-lg">💚</span>
          </p>
        </aside>
      </footer>
    </>
  );
}