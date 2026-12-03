// OPCIONAL: API con Route Handlers
//   GET  /api/notas?q=texto   -> lista (JSON)
//   POST /api/notas           -> crea (body JSON: titulo, contenido, latitud?, longitud?)
import { NextResponse } from "next/server";
import { crearNota, obtenerNotas } from "@/lib/notas";
import { esquemaNota } from "@/lib/validacion";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q") ?? undefined;
  const notas = await obtenerNotas(q);
  return NextResponse.json(notas);
}

export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null);
  const resultado = esquemaNota.safeParse(cuerpo);
  if (!resultado.success) {
    return NextResponse.json(
      { error: resultado.error.issues[0].message },
      { status: 400 },
    );
  }
  await crearNota(resultado.data);
  return NextResponse.json({ ok: true }, { status: 201 });
}
