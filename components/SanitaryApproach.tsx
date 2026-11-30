import Link from "next/link";

export const coverageTitle = "Desde Temuco, atención en todo Chile";
export const coverageDescription =
  "Coordinamos la atención según la comuna y el alcance del trabajo.";

const symptoms = ["Baja presión", "Fallas de bombas", "Rebalses recurrentes", "Capacidad insuficiente"];

const steps = [
  {
    title: "Evaluar la instalación",
    description: "Revisamos las fallas, la demanda y el estado de las redes, los equipos y el control.",
  },
  {
    title: "Priorizar mejoras",
    description: "Proponemos ajustes, mantenimiento o modernización según lo que se pueda aprovechar. Si la capacidad lo exige, evaluamos una ampliación.",
  },
  {
    title: "Verificar el resultado",
    description: "Comprobamos en operación si la intervención resuelve el problema, con mediciones según el caso.",
  },
];

export default function SanitaryApproach({ onConsult }: { onConsult: () => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <section
          id="enfoque"
          aria-labelledby="enfoque-titulo"
          className="grid scroll-mt-24 gap-8 rounded-3xl bg-slate-900 p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-x-16 lg:p-12"
        >
          <div>
            <h2 id="enfoque-titulo" className="max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
              ¿Qué podemos mejorar en tu instalación?
            </h2>
            <p className="mt-4 max-w-md leading-7 text-slate-200">
              El diagnóstico parte por entender qué está fallando y cómo afecta la operación.
            </p>
            <ul className="mt-5 grid gap-x-5 gap-y-2 text-sm text-slate-100 min-[375px]:grid-cols-2">
              {symptoms.map((symptom) => (
                <li key={symptom} className="border-l-2 border-sky-400 pl-3">{symptom}</li>
              ))}
            </ul>
          </div>

          <ol className="space-y-4 lg:row-span-2" aria-label="Cómo evaluamos tu instalación">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/15 pb-4 last:border-0 last:pb-0">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-300/15 text-sm font-semibold text-sky-200">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-200">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col items-start gap-3 lg:self-end">
            <a
              href="#contacto"
              onClick={onConsult}
              className="inline-flex min-h-12 items-center rounded-xl bg-sky-200 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Cuéntanos qué está fallando
            </a>
            <Link href="/insights/14" prefetch={false} className="py-2 text-sm text-sky-100 underline underline-offset-4">
              Cómo automatizar y monitorear una planta elevadora
            </Link>
          </div>
        </section>

        <section
          id="cobertura"
          aria-labelledby="cobertura-titulo"
          className="mt-4 flex scroll-mt-24 flex-wrap items-baseline gap-x-5 gap-y-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 sm:px-7"
        >
          <h2 id="cobertura-titulo" className="font-semibold">{coverageTitle}</h2>
          <p className="text-sm leading-6 text-slate-600">{coverageDescription}</p>
        </section>
      </div>
    </div>
  );
}
