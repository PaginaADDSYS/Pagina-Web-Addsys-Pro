export type SanitaryService = {
  id: string;
  title: string;
  description: string;
  reference?: { href: string; label: string };
};

export const diagnosticService: SanitaryService = {
  id: "diagnostico",
  title: "Diagnóstico y optimización sanitaria",
  description:
    "Si tu instalación tiene fallas recurrentes o ya no cubre la demanda, revisamos su operación y capacidad. Priorizamos mejoras que aprovechen los equipos y las redes que siguen siendo útiles.",
};

export const operatingServices: SanitaryService[] = [
  {
    id: "plantas-elevadoras",
    title: "Plantas elevadoras",
    description:
      "Si baja la presión, las bombas se detienen o una cámara rebalsa, evaluamos el bombeo y sus controles. Podemos ajustar la operación e incorporar alarmas o monitoreo según el problema.",
  },
  {
    id: "plantas-de-tratamiento",
    title: "Plantas de tratamiento",
    description:
      "Ayudamos a operadores cuando una planta de aguas servidas recibe más carga que antes o presenta fallas. Evaluamos el proceso y apoyamos el diseño, la operación o el mantenimiento según el diagnóstico.",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento sanitario",
    description:
      "Apoyamos a equipos de mantenimiento que enfrentan obstrucciones, fallas repetidas o desgaste. Revisamos los puntos críticos y planificamos las intervenciones según la operación de la instalación.",
  },
];

export const newProjectService: SanitaryService = {
  id: "proyecto-sanitario",
  title: "Proyectos sanitarios completos",
  description:
    "Para nuevas instalaciones, predios sin red disponible y obras que requieren una solución integral. Diseñamos y ejecutamos sistemas de agua potable y aguas servidas.",
  reference: {
    href: "/insights/15",
    label: "Abastecimiento por camión aljibe",
  },
};

export const projectServices: SanitaryService[] = [
  newProjectService,
  {
    id: "redes",
    title: "Diseño y construcción de redes",
    description:
      "Cuando una urbanización o instalación industrial necesita distribuir agua potable o recolectar aguas servidas, diseñamos y construimos las redes según su demanda.",
  },
  {
    id: "arranques-y-empalmes",
    title: "Arranques y empalmes",
    description:
      "Si un inmueble necesita conectarse a una red pública de agua potable o alcantarillado, apoyamos la ejecución del arranque o empalme y su coordinación técnica.",
  },
  {
    id: "extension-de-redes",
    title: "Extensión de redes",
    description:
      "Si la red disponible queda lejos o debe llegar a un nuevo sector, evaluamos cómo extenderla para atender el crecimiento de un proyecto urbano o industrial.",
  },
];

export const contactServices = [
  diagnosticService,
  ...operatingServices,
  ...projectServices,
];
