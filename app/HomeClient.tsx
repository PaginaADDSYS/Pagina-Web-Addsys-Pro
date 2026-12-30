"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

import ADDSYSInsights from "@/components/ADDSYSInsights";
import FeaturedProjects from "@/components/FeaturedProjects";
import ContactForm from "@/components/ContactForm";

import WaterScene from "@/components/WaterScene";
import HomeWaterProjects from "@/components/HomeWaterProjects";
import SanitaryApproach, { ContactPanel } from "@/components/SanitaryApproach";
import ServiceCard from "@/components/ServiceCard";
import { diagnosticService, newProjectService, operatingServices, projectServices } from "@/data/services";

import type { TarjetaInsight } from "@/components/ADDSYSInsights";

export default function AddsysWeb({ tarjetas }: { tarjetas: TarjetaInsight[] }) {
  const [ultimaPublicacion] = tarjetas;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement>(null);
  const heroSection = useRef<HTMLElement>(null);
  const approachSection = useRef<HTMLDivElement>(null);
  const contactSection = useRef<HTMLElement>(null);
  const projectsSection = useRef<HTMLElement>(null);
  const insightsSection = useRef<HTMLElement>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [approachInView, setApproachInView] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const [projectsInView, setProjectsInView] = useState(false);
  const [insightsInView, setInsightsInView] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isHovered = useRef(false);


  useEffect(() => {
    const hero = heroSection.current;
    const contact = contactSection.current;
    const approach = approachSection.current;
    const projects = projectsSection.current;
    const insights = insightsSection.current;
    if (!hero || !contact) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroInView(entry.isIntersecting);
        if (entry.target === approach) setApproachInView(entry.isIntersecting);
        if (entry.target === contact) setContactInView(entry.isIntersecting);
        if (entry.target === projects) setProjectsInView(entry.isIntersecting);
        if (entry.target === insights) setInsightsInView(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(contact);
    if (approach) observer.observe(approach);
    if (projects) observer.observe(projects);
    if (insights) observer.observe(insights);
    return () => observer.disconnect();
  }, []);

  // En móvil, la barra del navegador cambia la altura de las secciones
  // con unidades dvh mientras el enlace nativo se desplaza a Contacto.
  useEffect(() => {
    const contact = contactSection.current;
    if (!contact) return;

    let stop: (() => void) | undefined;
    function followContact(event: MouseEvent) {
      if (
        event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        !(event.target instanceof Element) ||
        !event.target.closest('a[href="#contacto"]') ||
        !window.matchMedia("(max-width: 1023px)").matches
      ) return;

      stop?.();
      const controller = new AbortController();
      const options = { passive: true, signal: controller.signal };
      let idle: number;
      const limit = window.setTimeout(() => stop?.(), 3000);
      stop = () => {
        controller.abort();
        window.clearTimeout(idle);
        window.clearTimeout(limit);
      };

      const align = () => {
        if (!contact || location.hash !== "#contacto" || contact.querySelector("form :focus")) return;
        const margin = parseFloat(getComputedStyle(contact).scrollMarginTop);
        const offset = contact.getBoundingClientRect().top - margin;
        if (Math.abs(offset) > 1) window.scrollBy({ top: offset, behavior: "instant" });
      };
      const settle = () => {
        window.clearTimeout(idle);
        idle = window.setTimeout(align, 140);
      };

      // Respetar de inmediato un nuevo gesto, el teclado y la edición del formulario.
      for (const type of ["pointerdown", "touchstart", "wheel", "keydown"]) {
        window.addEventListener(type, stop, options);
      }
      window.addEventListener("scroll", settle, options);
      window.addEventListener("resize", settle, options);
      window.visualViewport?.addEventListener("resize", settle, options);
      document.addEventListener("scrollend", align, options);
      settle();
    }

    document.addEventListener("click", followContact);
    return () => {
      document.removeEventListener("click", followContact);
      stop?.();
    };
  }, []);

  // El carrusel avanza solo mientras está en pantalla y la pestaña está activa.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const advance = () => {
      if (isHovered.current) return;

      const firstCard = container.querySelector(
        "[data-carousel-item]",
      ) as HTMLDivElement | null;
      const step = firstCard ? firstCard.offsetWidth + 16 : 300;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const nextLeft = container.scrollLeft + step;

      const isMobile = window.innerWidth < 768;

      if (nextLeft >= maxScrollLeft - 10) {
        if (isMobile) {
          container.scrollLeft = 0;
        } else {
          container.scrollTo({ left: 0, behavior: "smooth" });
        }
      } else {
        if (isMobile) {
          container.scrollLeft = nextLeft;
        } else {
          container.scrollTo({ left: nextLeft, behavior: "smooth" });
        }
      }
    };

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer: number | undefined;
    const stop = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };
    const sync = () => {
      if (!inView || document.hidden || motion.matches) {
        stop();
      } else if (timer === undefined) {
        timer = window.setInterval(advance, 3500);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(container);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const highlights = [
    "Experiencia en el rubro sanitario",
    "Atención a clientes industriales y domiciliarios",
    "Soluciones integrales y a medida",
  ];

  const trustPoints = [
    {
      title: "Asesoría experta",
      desc: "Te orientamos en cada etapa del proyecto para tomar decisiones técnicas claras y seguras.",
    },
    {
      title: "Ejecución eficiente",
      desc: "Priorizamos tiempos, coordinación y cumplimiento para que tu proyecto avance sin contratiempos.",
    },
    {
      title: "Soluciones a medida",
      desc: "Adaptamos cada propuesta a la necesidad real de tu proyecto, tu terreno y tu operación.",
    },
  ];

  const selectDiagnostic = () => setSelectedService(diagnosticService.id);

  const whatsappNumber = "56968785641";
  const whatsappMessage = encodeURIComponent(
    "Hola, quiero hablar de mi infraestructura sanitaria",
  );

  const scrollCarousel = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;

    const amount = 320;
    const nextLeft =
      direction === "left"
        ? Math.max(container.scrollLeft - amount, 0)
        : Math.min(
            container.scrollLeft + amount,
            container.scrollWidth - container.clientWidth,
          );

    container.scrollTo({ left: nextLeft, behavior: "smooth" });
  };

  return (
    <WaterScene className="min-h-screen text-slate-800">
      {/* HEADER */}
      <header
        className="sticky top-0 z-50 border-b border-slate-200 bg-white"
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            setMobileMenuOpen(false);
            mobileMenuButton.current?.focus();
          }
        }}
      >
        <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
          {/* LOGO */}
          <a href="#inicio" className="flex items-center">
            <img
              src="/logo-addsys.webp"
              width={794}
              height={247}
              alt="ADDSYS"
              className="h-20 w-auto object-contain"
            />
          </a>

          {/* MENÚ ESCRITORIO */}
          <nav className="hidden lg:flex items-center gap-7 text-base font-medium text-slate-700">
            <a href="#inicio" className="transition hover:text-sky-700">
              Inicio
            </a>

            <a href="#servicios" className="transition hover:text-sky-700">
              Servicios
            </a>

            <a href="#proyectos" className="transition hover:text-sky-700">
              Proyectos
            </a>

            <a href="#clientes" className="transition hover:text-sky-700">
              Clientes
            </a>

            <a href="#enfoque" className="transition hover:text-sky-700">
              Nuestro enfoque
            </a>

            <a
              href="#insights"
              className="font-semibold text-sky-700 transition hover:text-sky-800"
            >
              ADDSYS Insights
            </a>
          </nav>

          {/* CTA */}
          <a
            href="#contacto"
            onClick={() => setSelectedService(newProjectService.id)}
            className="hidden lg:inline-flex h-9 items-center justify-center rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Solicitar Cotización
          </a>

          {/* BOTÓN MÓVIL */}
          <button
            ref={mobileMenuButton}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 lg:hidden"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            aria-controls="navegacion-movil"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* MENÚ MÓVIL */}
        <div
          id="navegacion-movil"
          hidden={!mobileMenuOpen}
          className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-4 text-sm font-medium text-slate-700">
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="transition hover:text-sky-700"
            >
              Inicio
            </a>

            <a
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="transition hover:text-sky-700"
            >
              Servicios
            </a>

            <a
              href="#proyectos"
              onClick={() => setMobileMenuOpen(false)}
              className="transition hover:text-sky-700"
            >
              Proyectos
            </a>

            <a
              href="#clientes"
              onClick={() => setMobileMenuOpen(false)}
              className="transition hover:text-sky-700"
            >
              Clientes
            </a>

            <a
              href="#enfoque"
              onClick={() => setMobileMenuOpen(false)}
              className="transition hover:text-sky-700"
            >
              Nuestro enfoque
            </a>

            <a
              href="#insights"
              onClick={() => setMobileMenuOpen(false)}
              className="font-semibold text-sky-700"
            >
              ADDSYS Insights
            </a>

            <a
              href="#contacto"
              onClick={() => {
                setSelectedService(newProjectService.id);
                setMobileMenuOpen(false);
              }}
              className="rounded-xl bg-sky-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-sky-700"
            >
              Solicitar Cotización
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        ref={heroSection}
        className="scroll-mt-35 relative overflow-hidden bg-[radial-gradient(circle_at_15%_10%,_rgba(14,165,233,0.10),_transparent_30%),radial-gradient(circle_at_85%_85%,_rgba(56,189,248,0.08),_transparent_28%)]"
      >
        <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-3 px-5 py-4 max-[359px]:px-4 sm:gap-8 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-x-12 md:gap-y-6 lg:gap-y-4 lg:py-9">
          <div className="max-w-2xl md:col-start-1 md:row-start-1 md:self-end lg:self-start">
            <h1 className="text-[clamp(1.375rem,6.3vw,1.625rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-[clamp(2rem,5vw,3.5rem)] lg:text-[clamp(2.125rem,3.55vw,3rem)]">
              <span className="block text-center sm:hidden">
                <span className="block">Ingeniería sanitaria para</span>{" "}
                <span className="block">mejorar tu infraestructura</span>
              </span>
              <span className="hidden sm:inline">
                <span className="lg:block">Ingeniería sanitaria para</span>{" "}
                <span className="lg:block">mejorar la infraestructura</span>{" "}
                <span className="lg:block">que ya tienes</span>
              </span>
            </h1>

            <p className="mt-2 max-w-lg text-[0.9375rem] leading-5 text-slate-700 sm:mt-4 sm:text-lg sm:leading-relaxed lg:mt-3 lg:max-w-xl lg:text-base lg:leading-7">
              <span className="sm:hidden">
                Priorizamos el mejor funcionamiento de la infraestructura existente antes de evaluar crecimiento. Diseñamos, mantenemos y ejecutamos soluciones de agua potable y aguas servidas.
              </span>
              <span className="hidden sm:inline">
                Priorizamos el mejor funcionamiento de la infraestructura existente antes de evaluar crecimiento. Aplicamos ingeniería, mantenimiento y tecnología para mejorar su desempeño. Diseñamos, mantenemos y ejecutamos soluciones sanitarias.
              </span>
            </p>

            <div className="mt-3 grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-2 sm:mt-6 sm:gap-3 lg:mt-5">
              <a
                href="#contacto"
                onClick={selectDiagnostic}
                className="inline-flex min-h-11 items-center justify-center rounded-xl text-center leading-tight sm:leading-normal bg-sky-700 px-2 py-2 text-[0.8125rem] font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 max-[359px]:px-2 max-[359px]:text-[0.8125rem] sm:min-h-12 sm:px-5 sm:py-3 sm:text-base lg:px-4"
              >
                Cuéntanos qué está fallando
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hablar por WhatsApp"
                className="inline-flex min-h-11 items-center justify-center rounded-xl text-center leading-tight sm:leading-normal border border-green-500 bg-green-500 px-2 py-2 text-[0.8125rem] font-semibold text-green-950 transition hover:border-green-600 hover:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 max-[359px]:px-2 max-[359px]:text-[0.8125rem] sm:min-h-12 sm:px-5 sm:py-3 sm:text-base lg:px-4"
              >
                Hablar por WhatsApp
              </a>
            </div>

            {ultimaPublicacion && (
              <Link
                href={`/insights/${ultimaPublicacion.id}`}
                prefetch={false}
                className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl bg-sky-950 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3 text-white shadow-sm transition-colors hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 sm:mt-5"
              >
                <div>
                  <span className="block text-xs font-semibold text-sky-200">
                    ADDSYS Insights · Última publicación
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug sm:text-base">
                    {ultimaPublicacion.titulo}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="grid size-8 place-items-center sm:size-9 rounded-full bg-sky-800 text-lg"
                >
                  ↗
                </span>
              </Link>
            )}
          </div>

          <HomeWaterProjects />

          <dl className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2.5 text-slate-900 sm:gap-4 sm:py-4 sm:px-5 md:col-start-1 md:row-start-2 lg:py-3">
            <div>
              <dt className="text-xs text-slate-600 sm:text-sm">Trayectoria</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-semibold sm:mt-1 sm:text-base">8 años</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600 sm:text-sm">Ubicación</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-semibold sm:mt-1 sm:text-base">Temuco, Chile</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600 sm:text-sm">Cobertura</dt>
              <dd className="mt-0.5 text-[0.8125rem] font-semibold sm:mt-1 sm:text-base">Todo el país</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SERVICIOS + POR QUE ELEGIRNOS */}
      <section id="servicios" className="scroll-mt-0 py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* SERVICIOS */}
          <h2 className="text-3xl md:text-4xl font-bold">¿Cómo te ayudamos?</h2>
          <article className="mt-6 flex flex-col items-start gap-5 rounded-2xl border border-sky-200 bg-sky-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">{diagnosticService.title}</h3>
              <p className="mt-3 leading-7 text-slate-700">{diagnosticService.description}</p>
            </div>
            <a
              href="#contacto"
              onClick={selectDiagnostic}
              className="inline-flex min-h-12 shrink-0 items-center rounded-xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
            >
              Consultar por este servicio
            </a>
          </article>

          <div className="mt-10">
            <h3 className="text-2xl font-semibold text-slate-950">Instalaciones en operación</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {operatingServices.map((service) => (
                <ServiceCard key={service.id} service={service} onConsult={setSelectedService} />
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-2xl font-semibold text-slate-950">Proyectos nuevos y ampliaciones</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {projectServices.map((service) => (
                <ServiceCard key={service.id} service={service} onConsult={setSelectedService} />
              ))}
            </div>
          </div>

          {/* POR QUE ELEGIRNOS (ahora dentro del mismo contenedor) */}
          <div className="mt-20">
            <h2 className="text-3xl md:text-4xl font-bold">
              ¿Por qué elegir ADDSYS?
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              {trustPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
                >
                  <h3 className="font-semibold text-lg">{point.title}</h3>
                  <p className="mt-3 text-sm text-gray-600">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="rounded-[20px] border border-slate-200 bg-gradient-to-r from-sky-50 via-white to-white p-8 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-800 leading-tight max-w-4xl">
                Un equipo que respalda cada proyecto
              </h3>

              <p className="mt-4 text-gray-600 leading-7 md:text-justify">
                En ADDSYS contamos con personal técnico especializado y
                experiencia en terreno, lo que nos permite abordar cada proyecto
                con criterio profesional, eficiencia y soluciones adaptadas a la
                realidad de cada cliente.
              </p>

              <p className="mt-4 text-gray-600 leading-7 md:text-justify">
                Nuestro equipo combina conocimiento técnico y experiencia
                práctica, destacando la trayectoria de nuestro Gerente de
                operaciones, con más de 15 años de experiencia en empresas
                sanitarias, desarrollando nuevos negocios del rubro y 8 años
                como contratista en proyectos para empresas sanitarias y
                clientes industriales.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3">
                  <span className="font-semibold text-sky-700">•</span>{" "}
                  Profesionales con experiencia en el rubro sanitario
                </div>

                <div className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3">
                  <span className="font-semibold text-sky-700">•</span>{" "}
                  Conocimiento técnico en agua potable y aguas servidas
                </div>

                <div className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3">
                  <span className="font-semibold text-sky-700">•</span> Enfoque
                  práctico en ejecución y resolución de problemas
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={projectsSection}
        id="proyectos"
        aria-labelledby="proyectos-titulo"
        className="scroll-mt-20 bg-gradient-to-b from-transparent to-slate-50/45 pb-16 pt-3 md:pt-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="proyectos-titulo" className="mb-3 text-2xl font-bold leading-tight text-slate-900 md:mb-4 md:text-3xl lg:text-4xl">
            Proyectos destacados
          </h2>
          <FeaturedProjects onConsult={setSelectedService} />

          {/* CINTA DE PROYECTOS */}
          <div className="w-full mt-10 md:mt-14">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold">Más obras en terreno</h3>

              <div className="hidden md:mr-32 md:flex items-center gap-2 2xl:mr-0">
                <button
                  type="button"
                  onClick={() => scrollCarousel("left")}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  aria-label="Ver proyectos anteriores"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => scrollCarousel("right")}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  aria-label="Ver proyectos siguientes"
                >
                  →
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-3 sm:w-4 md:w-6 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-3 sm:w-4 md:w-6 bg-gradient-to-l from-white to-transparent" />

              <div
                ref={scrollRef}
                onMouseEnter={() => (isHovered.current = true)}
                onMouseLeave={() => (isHovered.current = false)}
                id="carousel"
                className="flex gap-4 overflow-x-auto py-4 snap-x snap-mandatory scroll-smooth px-6 md:px-10"
              >
                {[
                  {
                    img: "/Images/F_OB/Grid1.jpg",
                    titulo: "Planta elevadora de aguas servidas",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Grid3.png",
                    titulo: "Red de agua potable",
                    ubicacion: "Obra de infraestructura pública",
                  },
                  {
                    img: "/Images/100.jpeg",
                    titulo: "Planta elevadora de agua potable(PEAP)",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/101.jpeg",
                    titulo: "Pozo de absorción",
                    ubicacion: "Sistema particular de agua servida rural",
                  },
                  {
                    img: "/Images/102.jpeg",
                    titulo: "Planta elevadora de agua servida(PEAS)",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/103.jpeg",
                    titulo: "PEAS",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/104.jpeg",
                    titulo: "Tablero de fuerza y control",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/105.jpeg",
                    titulo:
                      "Limpieza de sistemas domiciliarios de agua servida",
                    ubicacion: "Infraestructura interior sanitaria",
                  },
                  {
                    img: "/Images/106.jpeg",
                    titulo: "Conexiones a redes públicas de agua servida",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/107.jpeg",
                    titulo: "Conexiones a redes públicas",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/108.jpeg",
                    titulo: "Conexiones a redes públicas",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/109.jpeg",
                    titulo:
                      "Limpieza de sistemas domiciliarios de agua servida",
                    ubicacion: "Infraestructura interior sanitaria",
                  },
                  {
                    img: "/Images/110.jpeg",
                    titulo:
                      "Limpieza de sistemas domiciliarios de agua servida",
                    ubicacion: "Infraestructura interior sanitaria",
                  },
                  {
                    img: "/Images/111.jpeg",
                    titulo: "Conexiones a redes públicas",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/F_OB/Carr1.jpg",
                    titulo: "PEAS",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Carr2.jpg",
                    titulo: "PEAS",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Carr5.jpg",
                    titulo: "Tablero de fuerza y control",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Carr6.jpg",
                    titulo: "Tablero de fuerza y control",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Carr11.png",
                    titulo: "Conexiones a redes públicas",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/F_OB/Carr12.jpg",
                    titulo: "Sistema interior de agua servida",
                    ubicacion: "Proyecto domiciliario",
                  },
                  {
                    img: "/Images/F_OB/Carr14.png",
                    titulo: "Pozo de absorción",
                    ubicacion: "Sistema particular de agua servida rural",
                  },
                  {
                    img: "/Images/F_OB/Carr15.png",
                    titulo: "Redes púbicas e interiores de agua servida",
                    ubicacion: "Red pública",
                  },
                  {
                    img: "/Images/F_OB/Carr16.png",
                    titulo: "Redes púbicas e interiores de agua servida",
                    ubicacion: "Red pública",
                  },
                  {
                    img: "/Images/F_OB/Carr17.png",
                    titulo: "Soluciones particulares de agua servida",
                    ubicacion: "Proyecto rural",
                  },
                  {
                    img: "/Images/F_OB/Carr18.png",
                    titulo: "Red interior de agua servida",
                    ubicacion: "Sistemas sanitarios urbanos",
                  },
                  {
                    img: "/Images/F_OB/Carr19.png",
                    titulo: "Sistema particular de agua servida",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr20.png",
                    titulo: "Sistema particular de agua servida",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr30.jpg",
                    titulo: "Sistema particular de agua potable",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr40.png",
                    titulo: "Sistema particular de agua potable",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr62.jpg",
                    titulo: "Operación Planta de Tratamiento de Aguas Servidas",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr63.jpg",
                    titulo: "Operación Planta de Tratamiento de Aguas Servidas",
                    ubicacion: "Sistema sanitario rural",
                  },
                  {
                    img: "/Images/F_OB/Carr64.jpg",
                    titulo: "Operación Planta de Tratamiento de Aguas Servidas",
                    ubicacion: "Sistema sanitario rural",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-[220px] sm:w-[320px] md:w-[340px] flex-none snap-center group"
                  >
                    <div className="relative overflow-hidden rounded-[20px] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
                      <img
                        src={item.img}
                        loading="lazy"
                        alt={item.titulo}
                        className="w-full h-[300px] sm:h-[340px] md:h-[400px] object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-0 p-4 text-white">
                        <div className="text-base font-semibold leading-tight">
                          {item.titulo}
                        </div>
                        <div className="text-sm text-gray-200">
                          {item.ubicacion}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-3">
              Desliza para ver más proyectos →
            </p>
          </div>
        </div>
      </section>

      {/* CLIENTES */}
      <section
        id="clientes"
        className="scroll-mt-0 relative overflow-hidden bg-[radial-gradient(circle_at_15%_10%,_rgba(14,165,233,0.10),_transparent_30%),radial-gradient(circle_at_85%_85%,_rgba(56,189,248,0.08),_transparent_28%)] py-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold">Nuestros clientes</h2>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Empresas e instituciones que han confiado en ADDSYS para el
            desarrollo de sus proyectos sanitarios.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10 items-center">
            {[
              "/logos/Cliente1.png",
              "/logos/Cliente2.png",
              "/logos/Cliente3.png",
              "/logos/Cliente4.png",
              "/logos/Cliente5.png",
              "/logos/Cliente6.png",
              "/logos/Cliente7.png",
              "/logos/Cliente8.png",
              "/logos/Cliente9.png",
              "/logos/Cliente10.png",
              "/logos/Cliente11.png",
            ].map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={logo}
                  loading="lazy"
                  alt={`Cliente ${i + 1}`}
                  className="h-[60px] object-contain opacity-80 hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div ref={approachSection}>
        <SanitaryApproach onConsult={selectDiagnostic} />
      </div>

      <ADDSYSInsights sectionRef={insightsSection} tarjetas={tarjetas} />

      <ContactPanel
        sectionRef={contactSection}
        whatsapp={"https://api.whatsapp.com/send?phone=" + whatsappNumber + "&text=" + whatsappMessage}
      >
        <ContactForm selectedService={selectedService} onServiceChange={setSelectedService} />
      </ContactPanel>

      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_1fr] items-start">
            {/* Marca */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/logo-addsys.webp"
                  width={794}
                  height={247}
                  alt="ADDSYS"
                  loading="lazy"
                  className="h-20 w-auto object-contain"
                />
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-500 max-w-md text-justify [text-align-last:left]">
                Soluciones sanitarias en agua potable y aguas servidas, con
                experiencia en proyectos domiciliarios, urbanos e industriales
                desde Temuco para todo Chile.
              </p>
            </div>

            {/* Navegación */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
                Navegación
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
                <a href="#inicio" className="transition hover:text-sky-700">
                  Inicio
                </a>
                <a href="#servicios" className="transition hover:text-sky-700">
                  Servicios
                </a>
                <a href="#proyectos" className="transition hover:text-sky-700">
                  Proyectos
                </a>
                <a href="#clientes" className="transition hover:text-sky-700">
                  Clientes
                </a>
                <a href="#cobertura" className="transition hover:text-sky-700">
                  Cobertura
                </a>
                <a href="#contacto" className="transition hover:text-sky-700">
                  Contacto
                </a>
              </div>
            </div>

            {/* Contacto */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
                Contacto
              </h3>
              <div className="mt-4 space-y-3 text-sm text-slate-500">
                <div>Temuco, Chile</div>
                <div>Atención en todo Chile</div>
                <div>operaciones@addsys.cl</div>
                <a
                  href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-xl bg-green-500 px-4 py-2 text-white shadow-sm transition hover:bg-green-600"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs text-slate-400">
            <div>
              © {new Date().getFullYear()} ADDSYS SpA. Todos los derechos
              reservados.
            </div>
            <div>Agua potable · Aguas servidas · Proyectos sanitarios</div>
          </div>
        </div>
      </footer>

      {/* BOTÓN WHATSAPP */}
      <a
        href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 rounded-full bg-green-500 px-5 py-3 text-white shadow-lg transition hover:bg-green-600 ${heroInView ? "invisible lg:visible" : ""} ${contactInView || approachInView ? "invisible" : projectsInView || insightsInView ? "max-md:invisible" : ""}`}
      >
        WhatsApp
      </a>
    </WaterScene>
  );
}
