"use client";

import Image from "next/image";
import { Anchor } from "lucide-react";

const regiones = [
  {
    id: "caribe",
    titulo: "El Caribe",
    items: [
      "República Dominicana",
      "Puerto Rico",
      "Jamaica",
      "Trinidad y Tobago",
      "Barbados",
    ],
    image: "/images/caribe.png",
    alt: "Mar Caribe con tonos turquesa",
  },
  {
    id: "centroamerica",
    titulo: "Centroamérica",
    items: ["Costa Rica", "Panamá", "Guatemala", "Honduras", "Nicaragua"],
    image: "/images/centroamerica.jpg",
    alt: "Océano con tonos azul-verdosos representando Centroamérica",
  },
  {
    id: "sudamerica",
    titulo: "Sudamérica",
    items: ["Colombia", "Panamá", "Venezuela", "Brasil", "Argentina", "Chile"],
    image: "/images/suramerica.jpg",
    alt: "Océano profundo con tonos índigo representando Sudamérica",
  },
];

export default function Cobertura() {
  return (
    <section id="cobertura" className="bg-slate-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/15">
            <Anchor className="h-4 w-4 text-amber-400" />
            Cobertura Regional Completa
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Conectamos los principales puertos del Caribe y Latinoamérica
          </h2>
          <p className="mt-4 text-white/80">
            Rutas optimizadas y servicios regulares para tus operaciones
            logísticas.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {regiones.map((r) => (
            <article
              key={r.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl ring-1 ring-white/10"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={r.image}
                  alt={r.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  priority={false}
                />
                {/* overlay suave para legibilidad si fuese necesario encima de la foto */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{r.titulo}</h3>
                <ul className="mt-4 space-y-2 text-white/85">
                  {r.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
