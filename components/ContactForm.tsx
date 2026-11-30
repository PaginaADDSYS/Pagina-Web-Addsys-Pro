"use client";

import { useState, type FormEvent } from "react";

const fieldClass =
  "w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-600";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: formData.get("nombre"),
          email: formData.get("email"),
          mensaje: formData.get("mensaje"),
        }),
      });
      const result = await response.json();

      if (!response.ok || result?.success !== true) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-medium">Nombre</label>
        <input id="contact-name" name="nombre" autoComplete="name" required className={fieldClass} />
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">Correo electrónico</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">Mensaje</label>
        <textarea
          id="contact-message"
          name="mensaje"
          placeholder="Cuéntanos brevemente tu proyecto"
          rows={4}
          required
          className={fieldClass + " min-h-[155px] resize-y"}
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 w-full rounded-2xl bg-sky-700 px-4 py-3 font-medium text-white transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Enviando…" : "Enviar solicitud"}
        </button>

        <div role="status" aria-atomic="true">
          {status === "success" && (
            <p className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
              Solicitud enviada correctamente. Te contactaremos pronto.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
              Ocurrió un problema al enviar la solicitud. Puedes volver a intentarlo.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
