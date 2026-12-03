"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { EstadoForm, ValoresForm } from "@/lib/validacion";

type Props = {
  accion: (estado: EstadoForm, formData: FormData) => Promise<EstadoForm>;
  inicial: ValoresForm;
  cancelarHref: string;
};

export function FormularioNota({ accion, inicial, cancelarHref }: Props) {
  const [estado, formAction, pendiente] = useActionState(accion, {
    error: null,
    valores: inicial,
  });

  // Etapa 6a: ubicación con la API de geolocalización del navegador
  const [coords, setCoords] = useState({
    lat: inicial.latitud,
    lng: inicial.longitud,
  });
  const [mensajeUbicacion, setMensajeUbicacion] = useState<string | null>(null);
  const [buscando, setBuscando] = useState(false);

  function obtenerUbicacion() {
    if (!("geolocation" in navigator)) {
      setMensajeUbicacion("Tu navegador no soporta geolocalización.");
      return;
    }
    setBuscando(true);
    setMensajeUbicacion(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
        });
        setMensajeUbicacion("Ubicación agregada a la nota.");
        setBuscando(false);
      },
      (err) => {
        const mensajes: Record<number, string> = {
          1: "Permiso de ubicación denegado.",
          2: "No se pudo determinar la ubicación.",
          3: "Se agotó el tiempo esperando la ubicación.",
        };
        setMensajeUbicacion(mensajes[err.code] ?? "Error de ubicación.");
        setBuscando(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function quitarUbicacion() {
    setCoords({ lat: "", lng: "" });
    setMensajeUbicacion("Ubicación quitada.");
  }

  return (
    <form action={formAction} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p role="alert" className="rounded border border-red-500 p-3 text-red-500">
          {estado.error}
        </p>
      )}

      <input
        name="titulo"
        required
        maxLength={255}
        placeholder="Título"
        defaultValue={estado.valores.titulo}
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        placeholder="Contenido"
        defaultValue={estado.valores.contenido}
        className="rounded border p-2"
      />

      <input type="hidden" name="latitud" value={coords.lat} readOnly />
      <input type="hidden" name="longitud" value={coords.lng} readOnly />

      <div className="flex flex-col gap-2 rounded border p-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={obtenerUbicacion}
            disabled={buscando}
            className="rounded border px-3 py-2 hover:bg-zinc-100 disabled:opacity-50 dark:hover:bg-zinc-800"
          >
            {buscando ? "Buscando ubicación..." : "📍 Agregar mi ubicación"}
          </button>
          {coords.lat && coords.lng && (
            <button
              type="button"
              onClick={quitarUbicacion}
              className="text-sm underline"
            >
              Quitar
            </button>
          )}
        </div>
        {coords.lat && coords.lng && (
          <p className="text-sm text-zinc-500">
            Lat: {coords.lat} · Lng: {coords.lng}
          </p>
        )}
        {mensajeUbicacion && (
          <p className="text-sm text-zinc-500" role="status">
            {mensajeUbicacion}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar"}
        </button>
        <Link
          href={cancelarHref}
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
