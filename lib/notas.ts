import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

type DatosNota = {
  titulo: string;
  contenido: string;
  latitud?: number;
  longitud?: number;
};

// Escapa los comodines de LIKE (% _ \) para que se busquen como texto literal
function escaparLike(texto: string) {
  return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function obtenerNotas(q?: string): Promise<Nota[]> {
  const termino = q?.trim();
  const condiciones = [eq(notas.archivada, false)];

  if (termino) {
    const patron = `%${escaparLike(termino)}%`;
    condiciones.push(
      or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))!,
    );
  }

  return db
    .select()
    .from(notas)
    .where(and(...condiciones))
    .orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: DatosNota) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(id: number, datos: DatosNota) {
  // OJO: el where es imprescindible; sin él se actualizarían todas las filas
  // latitud/longitud: si no vienen, se dejan en null explícitamente
  return db
    .update(notas)
    .set({
      titulo: datos.titulo,
      contenido: datos.contenido,
      latitud: datos.latitud ?? null,
      longitud: datos.longitud ?? null,
    })
    .where(eq(notas.id, id))
    .returning({ id: notas.id });
}

export async function borrarNota(id: number) {
  // OJO: el where es imprescindible; sin él se borraría toda la tabla
  return db.delete(notas).where(eq(notas.id, id)).returning({ id: notas.id });
}
