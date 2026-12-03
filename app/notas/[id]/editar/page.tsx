import { Suspense } from "react";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { editarNotaAction } from "@/app/notas/actions";
import { FormularioNota } from "@/components/FormularioNota";

async function Editar({
  params,
}: {
  params: PageProps<"/notas/[id]/editar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));
  if (!nota) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Editar nota</h1>
      {/* key={nota.id}: evita que el estado (errores) pase de una nota a otra */}
      <FormularioNota
        key={nota.id}
        accion={editarNotaAction.bind(null, nota.id)}
        inicial={{
          titulo: nota.titulo,
          contenido: nota.contenido,
          latitud: nota.latitud?.toString() ?? "",
          longitud: nota.longitud?.toString() ?? "",
        }}
        cancelarHref={`/notas/${nota.id}`}
      />
    </>
  );
}

export default function EditarNotaPage({
  params,
}: PageProps<"/notas/[id]/editar">) {
  return (
    <main className="p-4 md:p-8">
      <Suspense fallback={<p>Cargando nota...</p>}>
        <Editar params={params} />
      </Suspense>
    </main>
  );
}
