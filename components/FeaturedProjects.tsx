import Image from "next/image";

const projects = [
  {
    category: "Agua potable",
    title: "Planta elevadora domiciliaria",
    description:
      "Seis bombas impulsan el agua en paralelo. Las válvulas permiten aislar cada bomba para su mantenimiento.",
    photo: "/Images/F_OB/Grid2.jpg",
    alt: "Seis bombas verticales conectadas a una tubería común, con válvulas individuales",
    position: "object-[50%_32%]",
    labelStyle: "bg-sky-50 text-sky-900",
    service: "plantas-elevadoras",
    link: "Consultar por una planta elevadora",
  },
  {
    category: "Aguas servidas",
    title: "Alcantarillado en la vía pública",
    description:
      "Instalamos la tubería en una zanja entre la calzada y los árboles.",
    photo: "/Images/F_OB/Grid4.png",
    alt: "Cuadrilla junto a una zanja con tubería de alcantarillado al costado de la calzada",
    position: "object-[50%_10%]",
    labelStyle: "bg-[#f3e5d8] text-[#57361e]",
    service: "redes",
    link: "Consultar por alcantarillado",
  },
];

export default function FeaturedProjects({
  onConsult,
}: {
  onConsult: (service: string) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-5 lg:gap-8">
      {projects.map((project) => (
        <article
          key={project.service}
          className="group flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_6px_24px_rgba(8,47,73,0.07)]"
        >
          <div className="relative w-full h-[clamp(92px,17svh,180px)] max-[359px]:h-[15svh] overflow-hidden bg-slate-100 md:h-auto md:aspect-[1.85/1] md:max-h-[min(34svh,308px)]">
            <Image
              src={project.photo}
              alt={project.alt}
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 47vw, 94vw"
              className={`object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${project.position}`}
            />
            <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs md:left-4 md:top-4 md:py-1.5 md:text-sm font-semibold shadow-sm ${project.labelStyle}`}>
              {project.category}
            </span>
          </div>
          <div className="flex flex-1 flex-col px-4 pb-1 pt-3 md:px-5 md:pb-2 md:pt-4 lg:px-6 lg:pb-3 lg:pt-5">
            <h3 className="text-balance text-lg font-bold leading-tight text-slate-900 max-[359px]:text-base md:text-xl lg:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1.5 flex-1 text-[15px] leading-5 text-slate-600 max-[359px]:text-sm md:mt-2 md:leading-6 lg:text-base">
              {project.description}
            </p>
            <a
              href="#contacto"
              onClick={() => onConsult(project.service)}
              className="group/consulta mt-0.5 inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-semibold text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-4 md:mt-2 lg:text-base"
            >
              <span className="underline-offset-4 group-hover/consulta:underline group-active/consulta:underline group-focus-visible/consulta:underline">
                {project.link}
              </span>
              <span aria-hidden="true" className="text-xl">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
