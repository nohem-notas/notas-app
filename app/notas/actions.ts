"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  actualizarNota,
  borrarNota,
  crearNota,
} from "@/lib/notas";
import {
  esquemaNota,
  type EstadoForm,
  type ValoresForm,
} from "@/lib/validacion";

function leerValores(formData: FormData): ValoresForm {
  return {
    titulo: String(formData.get("titulo") ?? ""),
    contenido: String(formData.get("contenido") ?? ""),
    latitud: String(formData.get("latitud") ?? ""),
    longitud: String(formData.get("longitud") ?? ""),
  };
}

// Un id inválido es una petición manipulada: se LANZA el error
function validarId(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Identificador inválido");
  }
}

export async function crearNotaAction(
  _estado: EstadoForm,
  formData: FormData,
): Promise<EstadoForm> {
  const valores = leerValores(formData);
  const resultado = esquemaNota.safeParse(valores);

  // Un error de validación se DEVUELVE (lo muestra el formulario)
  if (!resultado.success) {
    return { error: resultado.error.issues[0].message, valores };
  }

  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas"); // redirect interrumpe la función: va al final
}

// Se usa con .bind(null, id): la acción recibe (id, estadoAnterior, formData)
export async function editarNotaAction(
  id: number,
  _estado: EstadoForm,
  formData: FormData,
): Promise<EstadoForm> {
  validarId(id);
  const valores = leerValores(formData);
  const resultado = esquemaNota.safeParse(valores);

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message, valores };
  }

  const filas = await actualizarNota(id, resultado.data);
  if (filas.length === 0) throw new Error("La nota no existe");

  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  validarId(id);
  await borrarNota(id);
  revalidatePath("/notas");
  redirect("/notas"); // el detalle ya no existe: se vuelve a la lista
}
