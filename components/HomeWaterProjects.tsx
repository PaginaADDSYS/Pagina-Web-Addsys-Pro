"use client";

import Image, { getImageProps } from "next/image";
import { useRef, useState, type CSSProperties } from "react";

// Cambiar la pareja semanal aquí, junto con sus rótulos y textos alternativos.
const homeWaterProjects = [
  {
    id: "potable",
    label: "Agua potable",
    caption: "Medidor y remarcador",
    src: "/Images/Hero/potable-2026-12-28.webp",
    alt: "Medidor azul y remarcador de agua potable con sus conexiones",
    position: "50% 46%",
    mobilePosition: "50% 46%",
  },
  {
    id: "servidas",
    label: "Aguas servidas",
    caption: "Obra de alcantarillado en Chomio",
    src: "/Images/Hero/servidas-2026-12-28.webp",
    alt: "Cámara y tuberías de alcantarillado instaladas en una zanja de Chomio",
    position: "50% 42%",
    mobilePosition: "50% 23%",
  },
] as const;

type WaterProject = (typeof homeWaterProjects)[number];

// El encuadre puede recortar los lados de una foto panorámica.
const photoSizes =
  "(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 3rem), (min-width: 640px) calc(100vw - 3rem), (min-width: 359px) calc(100vw - 2.5rem), calc(100vw - 2rem)";

function imageOptions(project: WaterProject) {
  return {
    src: project.src,
    alt: project.alt,
    sizes: photoSizes,
    fill: true,
  };
}

export default function HomeWaterProjects() {
  const [selectedProject, setSelectedProject] = useState<WaterProject>(
    homeWaterProjects[0],
  );
  const [pendingProject, setPendingProject] = useState<WaterProject | null>(null);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [imageError, setImageError] = useState(false);
  const request = useRef(0);

  async function selectProject(project: WaterProject) {
    if (project.id === pendingProject?.id) return;

    const requestId = ++request.current;
    setImageError(false);

    if (project.id === selectedProject.id) {
      setPendingProject(null);
      return;
    }

    setPendingProject(project);
    const { props } = getImageProps(imageOptions(project));
    const preview = new window.Image();
    preview.sizes = props.sizes ?? "";
    preview.srcset = props.srcSet ?? "";
    preview.src = props.src;

    try {
      await preview.decode();
      if (request.current === requestId) {
        setHasSwitched(true);
        setSelectedProject(project);
      }
    } catch {
      if (request.current === requestId) setImageError(true);
    } finally {
      if (request.current === requestId) setPendingProject(null);
    }
  }

  return (
    <section
      aria-label="Obras de agua potable y aguas servidas"
      className="min-w-0 max-sm:[@media(max-height:720px)]:order-last md:col-start-2 md:row-span-2 md:row-start-1 md:self-center lg:self-start"
    >
      <div className="grid grid-cols-2 gap-3 max-[359px]:gap-2" role="group" aria-label="Elegir obra">
        {homeWaterProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            aria-pressed={selectedProject.id === project.id}
            aria-controls="obra-foto-portada"
            onClick={() => void selectProject(project)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-2.5 py-2 text-sm font-semibold leading-snug aria-pressed:shadow-[0_3px_0_currentColor] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current max-[359px]:gap-1 max-[359px]:px-2 ${
              project.id === "potable"
                ? "border-sky-700/45 bg-sky-50 text-sky-950 hover:bg-sky-100 aria-pressed:border-sky-800 aria-pressed:bg-sky-100"
                : "border-[#8a6345]/55 bg-[#edded0] text-[#492e1a] hover:bg-[#e8d1b9] aria-pressed:border-[#765236] aria-pressed:bg-[#e8d1b9]"
            }`}
          >
            {project.label}
            <span
              aria-hidden="true"
              className={selectedProject.id === project.id ? undefined : "invisible"}
            >
              ✓
            </span>
          </button>
        ))}
      </div>

      <figure
        id="obra-foto-portada"
        data-category={selectedProject.id}
        aria-busy={pendingProject !== null}
        className="home-water-project-card relative isolate mx-auto mt-4 aspect-[16/10] w-full overflow-hidden max-sm:max-h-[26svh] rounded-2xl bg-slate-100 shadow-lg shadow-sky-950/15 ring-2 ring-sky-800 ring-offset-2 data-[category=servidas]:ring-[#765236] sm:mt-4 md:aspect-[4/3]"
      >
        <div
          key={selectedProject.id}
          className={`absolute inset-0 ${hasSwitched ? "home-water-project-enter" : ""}`}
        >
          <Image
            {...imageOptions(selectedProject)}
            loading="eager"
            fetchPriority={hasSwitched ? undefined : "high"}
            className="home-water-project-photo object-cover object-[var(--hero-photo-mobile-position)] sm:object-[var(--hero-photo-position)]"
            style={{
              "--hero-photo-position": selectedProject.position,
              "--hero-photo-mobile-position": selectedProject.mobilePosition,
            } as CSSProperties}
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/65 to-transparent px-3 pb-3 pt-8 text-sm font-semibold text-white sm:px-4 sm:pb-4">
          {selectedProject.caption}
        </figcaption>
      </figure>
      {imageError && (
        <p role="status" className="mt-2 text-sm text-slate-700">
          No se pudo cargar la foto. Puedes volver a seleccionarla.
        </p>
      )}
    </section>
  );
}
