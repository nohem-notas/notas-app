export function formatearFecha(
  fecha: Date,
  mes: "short" | "long" = "short",
) {
  return fecha.toLocaleDateString("es-MX", {
    day: "numeric",
    month: mes,
    year: "numeric",
    timeZone: "America/Mexico_City", // evita cambios de día entre servidor y cliente
  });
}
