import { FormularioNota } from "@/components/FormularioNota";
import { crearNotaAction } from "@/app/notas/actions";

export default function NuevaNotaPage() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Nueva nota</h1>
      <FormularioNota
        accion={crearNotaAction}
        inicial={{ titulo: "", contenido: "", latitud: "", longitud: "" }}
        cancelarHref="/notas"
      />
    </main>
  );
}
