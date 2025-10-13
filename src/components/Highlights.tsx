"use client";

import { Ship, Clock3, Shield } from "lucide-react";

const items = [
  {
    title: "Flota Moderna",
    description:
      "Embarcaciones de última generación equipadas con tecnología avanzada para garantizar la seguridad de su carga.",
    Icon: Ship,
  },
  {
    title: "Puntualidad",
    description:
      "Cumplimos con los tiempos de entrega establecidos, optimizando las rutas para máxima eficiencia.",
    Icon: Clock3,
  },
  {
    title: "Seguridad Total",
    description:
      "Protocolos de seguridad internacionales y seguros completos para proteger su inversión.",
    Icon: Shield,
  },
];

export default function Highlights() {
  return (
    <section className="relative overflow-hidden bg-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        {/* encabezado */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-amber-400">
            Innovación, Confiabilidad y Eficiencia
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Lo que nos diferencia en cada embarque
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Operamos con estándares internacionales y un enfoque obsesivo en
            la puntualidad, la seguridad y la modernización constante.
          </p>
        </div>

        {/* grid */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          {items.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-amber-400/30 hover:bg-white/[0.07]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 ring-1 ring-amber-400/40">
                  <Icon className="h-6 w-6 text-amber-300" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {description}
                  </p>
                </div>
              </div>

              {/* borde glow sutil al pasar */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-amber-400/0 transition group-hover:ring-2 group-hover:ring-amber-400/30" />
            </div>
          ))}
        </div>
      </div>

      {/* decoración sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />
    </section>
  );
}
