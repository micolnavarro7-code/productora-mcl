"use client";

import { useState } from "react";

/**
 * Formulario de contacto (PLACEHOLDER sin backend).
 * Al enviar abre el cliente de correo del usuario con los datos
 * pre-rellenados (fallback mailto). Antes de producción, conectar a
 * un servicio (Formspree, Resend, una API route /app/api/contacto, etc.).
 */
export default function ContactForm({
  emailDestino,
}: {
  emailDestino: string;
}) {
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "");
    const email = String(data.get("email") ?? "");
    const motivo = String(data.get("motivo") ?? "");
    const mensaje = String(data.get("mensaje") ?? "");

    const subject = `[Web MCL] ${motivo} — ${nombre}`;
    const body = `Nombre: ${nombre}\nEmail: ${email}\nMotivo: ${motivo}\n\n${mensaje}`;
    const href = `mailto:${emailDestino}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setEnviado(true);
    window.location.href = href;
  }

  const inputCls =
    "w-full rounded-lg border border-borde bg-ceniza px-4 py-3 text-blanco placeholder:text-neutral-500 outline-none transition-colors focus:border-mostaza";
  const labelCls =
    "mb-2 block text-sm font-semibold uppercase tracking-wide text-gris";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="nombre" className={labelCls}>
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          autoComplete="name"
          className={inputCls}
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label htmlFor="email" className={labelCls}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputCls}
          placeholder="tu@email.com"
        />
      </div>

      <div>
        <label htmlFor="motivo" className={labelCls}>
          Motivo
        </label>
        <select id="motivo" name="motivo" className={inputCls} defaultValue="Contratación">
          <option>Contratación</option>
          <option>Prensa</option>
          <option>Otros</option>
        </select>
      </div>

      <div>
        <label htmlFor="mensaje" className={labelCls}>
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          className={`${inputCls} resize-y`}
          placeholder="Cuéntanos en qué podemos ayudarte"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-mostaza px-7 py-3 text-sm font-semibold uppercase tracking-wide text-negro transition-transform duration-200 hover:-translate-y-0.5 hover:bg-mostaza-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza"
      >
        Enviar mensaje
      </button>

      <p
        role="status"
        className={`text-sm ${enviado ? "text-mostaza" : "text-neutral-500"}`}
      >
        {enviado
          ? "Se abrirá tu cliente de correo con el mensaje listo para enviar."
          : "Formulario de ejemplo: al enviar se abrirá tu cliente de correo. Conectar a un backend/servicio (p. ej. Formspree o una API route) antes de producción."}
      </p>
    </form>
  );
}
