import Link from "next/link";
import type { SanitaryService } from "@/data/services";

export default function ServiceCard({
  service,
  onConsult,
}: {
  service: SanitaryService;
  onConsult: (serviceId: string) => void;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h4 className="text-lg font-semibold text-slate-950">{service.title}</h4>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
      {service.reference && (
        <Link href={service.reference.href} prefetch={false} className="mt-4 text-sm text-sky-800 underline underline-offset-4">
          {service.reference.label}
        </Link>
      )}
      <a
        href="#contacto"
        onClick={() => onConsult(service.id)}
        aria-label={"Consultar por este servicio: " + service.title}
        className="mt-5 inline-flex min-h-11 items-center self-start text-sm font-semibold text-sky-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Consultar por este servicio
      </a>
    </article>
  );
}
