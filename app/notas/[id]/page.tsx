import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { formatearFecha } from "@/lib/fechas";

async function Detalle({
  params,
}: {
  params: PageProps<"/notas/[id]">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));
  if (!nota) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold">{nota.titulo}</h1>
      <p className="mt-2 whitespace-pre-wrap">{nota.contenido}</p>
      <p className="mt-2 text-sm text-zinc-500">
        {formatearFecha(nota.creadaEn, "long")}
      </p>

      {nota.latitud !== null && nota.longitud !== null && (
        <p className="mt-2 text-sm">
          📍 {nota.latitud.toFixed(5)}, {nota.longitud.toFixed(5)} ·{" "}
          <a
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
            href={`https://www.google.com/maps?q=${nota.latitud},${nota.longitud}`}
          >
            Ver en el mapa
          </a>
        </p>
      )}

      <div className="mt-4 flex gap-4">
        <Link href={`/notas/${nota.id}/editar`} className="underline">
          Editar
        </Link>
        <Link href={`/notas/${nota.id}/borrar`} className="text-red-600 underline">
          Borrar
        </Link>
        <Link href="/notas" className="underline">
          Volver
        </Link>
      </div>
    </>
  );
}

export default function NotaPage({ params }: PageProps<"/notas/[id]">) {
  return (
    <main className="break-words p-4 md:p-8">
      <Suspense fallback={<p>Cargando nota...</p>}>
        <Detalle params={params} />
      </Suspense>
    </main>
  );
}
