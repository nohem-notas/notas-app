"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [texto, setTexto] = useState(searchParams.get("q") ?? "");

  // Debounce: espera 300 ms sin teclear antes de cambiar la URL
  useEffect(() => {
    const temporizador = setTimeout(() => {
      const limpio = texto.trim();
      const actual = searchParams.get("q") ?? "";
      if (limpio === actual) return;

      const params = new URLSearchParams(searchParams.toString());
      if (limpio) params.set("q", limpio);
      else params.delete("q");

      const qs = params.toString();
      // replace: no agrega una entrada al historial por cada letra
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, 300);

    return () => clearTimeout(temporizador);
  }, [texto, searchParams, pathname, router]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Buscar notas..."
      aria-label="Buscar notas"
      className="min-w-0 flex-1 rounded border p-2"
    />
  );
}
