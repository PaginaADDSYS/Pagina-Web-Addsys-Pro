import { publicaciones, publicacionesRecientes } from "@/data/actualidad";
import AddsysWeb from "./HomeClient";

export default function Page() {
  // La portada solo necesita los datos visibles de cada tarjeta.
  const destacadaId = publicaciones.find((p) => p.destacada)?.id;
  const tarjetas = publicacionesRecientes.map(
    ({ id, titulo, categoria, imagen, resumen, fecha, tiempoLectura }) => ({
      id, titulo, categoria, imagen, resumen, fecha, tiempoLectura,
      destacada: id === destacadaId,
    }),
  );

  return <AddsysWeb tarjetas={tarjetas} />;
}
