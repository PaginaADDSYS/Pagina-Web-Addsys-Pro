import { Resend } from "resend";
import { contactServices } from "@/data/services";

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);

  if (typeof body !== "object" || body === null) {
    return Response.json({ success: false }, { status: 400 });
  }

  const { nombre, email, mensaje, servicio } = body as Record<string, unknown>;
  const service = contactServices.find(({ id }) => id === servicio);

  if (
    typeof nombre !== "string" || !nombre.trim() ||
    typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email.trim()) ||
    typeof mensaje !== "string" || !mensaje.trim() ||
    (servicio != null && servicio !== "" && !service)
  ) {
    return Response.json({ success: false }, { status: 400 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const name = nombre.trim().replace(/\s+/g, " ");
    const { data, error } = await resend.emails.send({
      from: "ADDSYS Contacto <contacto@addsys.cl>",
      to: ["operaciones@addsys.cl"],
      subject: `Nueva solicitud web - ${name}`,
      text: [
        "Nueva solicitud desde addsys.cl",
        "",
        `Nombre: ${name}`,
        `Correo: ${email.trim()}`,
        ...(service ? [`Servicio: ${service.title}`] : []),
        "",
        "Mensaje:",
        mensaje.trim(),
      ].join("\n"),
    });

    if (error || !data?.id) {
      console.error("Resend no aceptó la solicitud web", error?.name);
      return Response.json({ success: false }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch {
    console.error("No se pudo enviar la solicitud web");
    return Response.json({ success: false }, { status: 500 });
  }
}
