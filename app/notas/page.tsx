import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";

async function ListaNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const { q } = await searchParams;
  const termino = (Array.isArray(q) ? q[0] : q)?.trim() || undefined;
  const notas = await obtenerNotas(termino); // el filtrado ocurre en la BD

  return (
    <>
      <p className="mt-2 text-sm text-zinc-500" aria-live="polite">
        {notas.length} {notas.length === 1 ? "nota" : "notas"}
      </p>
      <TablaNotas notas={notas} q={termino} />
    </>
  );
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Suspense fallback={<div className="min-w-0 flex-1" />}>
          <BuscadorNotas />
        </Suspense>
        <Link
          href="/notas/nueva"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Nueva nota
        </Link>
      </div>

      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
