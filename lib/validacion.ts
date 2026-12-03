import { z } from "zod";

// Convierte "" en undefined para que la ubicación sea opcional
const coordenada = (min: number, max: number) =>
  z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.coerce.number().min(min).max(max).optional(),
  );

export const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
  latitud: coordenada(-90, 90),
  longitud: coordenada(-180, 180),
});

export type ValoresForm = {
  titulo: string;
  contenido: string;
  latitud: string;
  longitud: string;
};

export type EstadoForm = {
  error: string | null;
  valores: ValoresForm;
};
