import Link from "next/link";
import type { ReactNode, Ref } from "react";
import styles from "./ApproachContact.module.css";

const symbols = {
  arrow: <><path d="M4 12h16m-6-6 6 6-6 6"/></>,
  jump: <><path d="M6 18 18 6M6 6h12v12"/></>,
  place: <><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.7"/></>,
  flow: <><path d="M2 7q2.5 2.5 5 0t5 0 5 0 5 0M2 12q2.5 2.5 5 0t5 0 5 0 5 0M2 17q2.5 2.5 5 0t5 0 5 0 5 0"/></>,
  dial: <><path d="M3.4 18a10 10 0 1 1 17.2 0Z M12 5v2M5 9l1.5 1M19 9l-1.5 1M12 14l4-5"/><circle cx="12" cy="14" r="1.5"/></>,
  pump: <><circle cx="11" cy="13" r="6.7"/><path d="M11 6.3H21V11h-3.5M7 19l-1 2h11l-1-2M11 13l2 2m-2-2 1-3m-1 3-3 .6M2 10v6"/></>,
  tank: <><ellipse cx="12" cy="5.5" rx="7" ry="3"/><path d="M5 5.5v13c0 4 14 4 14 0v-13M5 12q3 1.8 7 0t7 0M9 15v2m3-2v2m3-2v2"/></>,
  chat: <><path d="M4 17a9.6 9.6 0 1 1 3.4 3L2 22l2-5Z"/><path d="m8 7 1-1 2 4-1.3 1.5a8 8 0 0 0 3.5 3.3L15 13l3 1.8-1 2c-3 3-12-6-9-9.8Z"/></>,
  pen: <><path d="M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 5l3 3M9 12l9-9a2.1 2.1 0 0 1 3 3l-9 9-4 1 1-4Z"/></>,
};

function Icon({ name, size = 22 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {symbols[name]}
    </svg>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <div className={styles.kicker}><Icon name="flow" size={24} />{children}</div>;
}

function Coverage({ anchor = false }: { anchor?: boolean }) {
  return (
    <div id={anchor ? "cobertura" : undefined} className={styles.zona}>
      <Icon name="place" size={26} />
      <div>
        <strong>Desde Temuco, atención en todo Chile</strong>
        <span>Coordinamos la atención según la comuna y el alcance del trabajo.</span>
      </div>
    </div>
  );
}

const symptoms = [
  ["dial", "Baja presión"], ["pump", "Fallas de bombas"],
  ["flow", "Rebalses recurrentes"], ["tank", "Capacidad insuficiente"],
] as const;

const steps = [
  {
    title: "Evaluar la instalación",
    description: "Revisamos las fallas, la demanda y el estado de las redes, los equipos y el control.",
    short: "Revisamos las fallas, la demanda y los equipos.",
  },
  {
    title: "Priorizar mejoras",
    description: "Proponemos ajustes, mantenimiento o modernización según lo que se pueda aprovechar. Si la capacidad lo exige, evaluamos una ampliación.",
    short: "Priorizamos lo que se puede aprovechar y evaluamos si hace falta ampliar.",
  },
  {
    title: "Verificar el resultado",
    description: "Comprobamos en operación si la intervención resuelve el problema, con mediciones según el caso.",
    short: "Medimos en operación si la solución funciona.",
  },
];

export default function SanitaryApproach({ onConsult }: { onConsult: () => void }) {
  return (
    <section id="enfoque" aria-labelledby="enfoque-titulo" className={styles.enfoque}>
      <div className={styles.interior}>
        <div className={styles.duo}>
          <div className={styles.entrada}>
            <Label>Nuestro enfoque</Label>
            <h2 id="enfoque-titulo">¿Qué podemos mejorar <em>en tu instalación?</em></h2>
            <p className={styles.bajada}>
              <span className={styles.largo}>El diagnóstico parte por entender qué está fallando y cómo afecta la operación.</span>
              <span className={styles.breve}>Identificamos la falla y cómo afecta la operación.</span>
            </p>
            <ul className={styles.fallas}>
              {symptoms.map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}
            </ul>
          </div>
          <ol className={styles.pasos} aria-label="Cómo evaluamos tu instalación">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p><span className={styles.largo}>{step.description}</span><span className={styles.breve}>{step.short}</span></p>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.acciones}>
            <a href="#contacto" onClick={onConsult} className={styles.consulta}>
              Cuéntanos qué está fallando <Icon name="arrow" size={19} />
            </a>
            <Link href="/insights/14" prefetch={false} className={styles.lectura}>
              <span className={styles.largo}>Cómo automatizar y monitorear una planta elevadora</span>
              <span className={styles.breve}>Automatización de plantas elevadoras</span>
              <Icon name="jump" size={15} />
            </Link>
          </div>
        </div>
        <Coverage anchor />
      </div>
    </section>
  );
}

export function ContactPanel({ sectionRef, whatsapp, children }: {
  sectionRef: Ref<HTMLElement>;
  whatsapp: string;
  children: ReactNode;
}) {
  return (
    <section id="contacto" ref={sectionRef} tabIndex={-1} aria-labelledby="contacto-titulo" className={styles.contacto}>
      <div className={styles.interior}>
        <div className={styles.entrada}>
          <Label>Contacto</Label>
          <h2 id="contacto-titulo">Cuéntanos qué <em>necesitas resolver</em></h2>
          <p className={styles.bajada}>Si tienes una falla en una instalación en uso o necesitas cotizar una obra, envíanos los antecedentes para orientar la consulta.</p>
        </div>
        <div className={styles.ficha}>
          <div className={styles.solicitud}>
            <h3><Icon name="pen" />Solicitar contacto</h3>
            {children}
          </div>
          <div className={styles.canal}>
            <Coverage />
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={styles.whats}>
              <Icon name="chat" />Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
