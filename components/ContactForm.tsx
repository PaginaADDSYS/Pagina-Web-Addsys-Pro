"use client";

import { useState, type FormEvent } from "react";
import { contactServices } from "@/data/services";

const fieldClass =
  "min-h-11 w-full rounded-2xl border border-slate-300 py-2 outline-none focus:ring-2 focus:ring-sky-600 md:py-3";

export default function ContactForm({
  selectedService,
  onServiceChange,
}: {
  selectedService: string;
  onServiceChange: (serviceId: string) => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function clearConfirmation() {
    if (status === "success") setStatus("idle");
  }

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
          servicio: selectedService,
        }),
      });
      const result = await response.json();

      if (!response.ok || result?.success !== true) {
        setStatus("error");
        return;
      }

      form.reset();
      onServiceChange("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={submit}
      onChange={clearConfirmation}
      onFocus={(event) => {
        if (event.target.matches("input, select, textarea")) clearConfirmation();
      }}
      className="grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-1 md:gap-4 lg:grid-cols-2 lg:gap-y-3"
    >
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-medium">Nombre</label>
        <input id="contact-name" name="nombre" autoComplete="name" required className={fieldClass + " px-3 md:px-4"} />
      </div>

      <div className="grid min-w-0 gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">Correo<span className="hidden md:inline"> electrónico</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass + " px-3 md:px-4"} />
      </div>

      <div className="col-span-full grid min-w-0 gap-1.5">
        <label htmlFor="contact-service" className="text-sm font-medium">
          Servicio <span className="font-normal text-slate-600">(opcional)</span>
        </label>
        <select
          id="contact-service"
          name="servicio"
          value={selectedService}
          onChange={(event) => onServiceChange(event.target.value)}
          className={fieldClass + " bg-white pl-2 pr-1 sm:px-4"}
        >
          <option value="">Selecciona un servicio</option>
          {contactServices.map((service) => (
            <option key={service.id} value={service.id}>{service.title}</option>
          ))}
        </select>
      </div>

      <div className="col-span-full grid gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">Mensaje</label>
        <p id="contact-message-help" className="text-sm leading-5 text-slate-600">
          <span className="md:hidden">Incluye la comuna, el tipo de instalación y qué necesitas.</span>
          <span className="hidden md:inline">Indícanos la comuna, el tipo de instalación y el problema observado o la obra que necesitas.</span>
        </p>
        <textarea
          id="contact-message"
          name="mensaje"
          aria-describedby="contact-message-help"
          rows={3}
          required
          className={fieldClass + " min-h-24 resize-y px-3 md:min-h-[155px] md:px-4 lg:h-28 lg:min-h-28"}
        />
      </div>

      <div className="col-span-full">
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
