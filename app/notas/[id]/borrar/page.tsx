import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { borrarNotaAction } from "@/app/notas/actions";

async function Borrar({
  params,
}: {
  params: PageProps<"/notas/[id]/borrar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));
  if (!nota) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Borrar nota</h1>
      <p className="mt-2">
        ¿Seguro que quieres borrar «<strong>{nota.titulo}</strong>»? Esta acción
        no se puede deshacer.
      </p>
      {/* Es un formulario (POST) y no un enlace (GET): borrar cambia datos */}
      <form
        action={borrarNotaAction.bind(null, nota.id)}
        className="mt-4 flex gap-3"
      >
        <button
          type="submit"
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Sí, borrar
        </button>
        <Link
          href={`/notas/${nota.id}`}
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </form>
    </>
  );
}

export default function BorrarNotaPage({
  params,
}: PageProps<"/notas/[id]/borrar">) {
  return (
    <main className="break-words p-4 md:p-8">
      <Suspense fallback={<p>Cargando nota...</p>}>
        <Borrar params={params} />
      </Suspense>
    </main>
  );
}
