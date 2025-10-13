// src/components/Footer.tsx
"use client";

import Link from "next/link";
import { Anchor, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      aria-labelledby="site-footer"
      className="
        relative isolate bg-slate-900 text-white
        left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen
      "
    >
      {/* overlay sutil (no bloquea clicks gracias a pointer-events-none) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-black/10 to-transparent" />

      <div
        className="relative mx-auto max-w-7xl px-6 pt-12 sm:pt-14
        pb-[calc(theme(spacing.16)+min(env(safe-area-inset-bottom),theme(spacing.3)))]
        sm:pb-[calc(theme(spacing.12)+min(env(safe-area-inset-bottom),theme(spacing.3)))]"
      >
        {/* Marca (AHORA ES LINK A HOME) */}
        <Link
          href="/"
          aria-label="Volver al inicio"
          className="flex items-center gap-3 hover:opacity-95 transition-opacity"
        >
          <div className="rounded-md bg-white/10 p-2 ring-1 ring-white/15">
            <Anchor className="h-7 w-7 text-white" aria-hidden="true" />
          </div>
          <div className="text-lg font-semibold tracking-tight">
            Caribe Travel Express and Services Inc
          </div>
        </Link>

        <p className="mt-3 max-w-2xl text-sm text-white/80">
          Conectando el Caribe y Latinoamérica a través del mar con servicios de
          transporte confiables y eficientes.
        </p>

        {/* Grid (3 columnas en lg) */}
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Servicios */}
          <div>
            <h3 className="text-sm font-semibold text-white">Servicios</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="#servicios" className="text-yellow-400 hover:text-yellow-300">
                  Transporte de Contenedores
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-yellow-400 hover:text-yellow-300">
                  Carga Especializada
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-yellow-400 hover:text-yellow-300">
                  Logística Integral
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-yellow-400 hover:text-yellow-300">
                  Seguros de Carga
                </Link>
              </li>
            </ul>
          </div>

          {/* Rutas */}
          <div>
            <h3 className="text-sm font-semibold text-white">Rutas</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="#cobertura" className="text-yellow-400 hover:text-yellow-300">
                  Caribe - México
                </Link>
              </li>
              <li>
                <Link href="#cobertura" className="text-yellow-400 hover:text-yellow-300">
                  Centroamérica
                </Link>
              </li>
              <li>
                <Link href="#cobertura" className="text-yellow-400 hover:text-yellow-300">
                  Costa Atlántica
                </Link>
              </li>
              <li>
                <Link href="#cobertura" className="text-yellow-400 hover:text-yellow-300">
                  Costa Pacífica
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div id="contacto" >
            <h3 className="text-sm font-semibold text-white">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-white/70" aria-hidden="true" />
                <a
                  href="mailto:contacto@caribetravelexpress.com"
                  className="text-yellow-400 hover:text-yellow-300"
                >
                  contacto@caribetravelexpress.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-white/70" aria-hidden="true" />
                <a
                  href="tel:+13058513004"
                  className="text-yellow-400 hover:text-yellow-300"
                >
                  +1 (305) 851-3004
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-white/70" aria-hidden="true" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=10230+NW+80th+Ave%2C+Hialeah+Gardens%2C+FL+33016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white"
                >
                  10230 NW 80th Ave, 33016<br />
                  Hialeah Gardens, FL
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px w-full bg-white/10" />

        {/* Legal */}
        <div className="mt-6 flex flex-col gap-1 text-xs text-white/70 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2025 Caribe Travel Express and Services Inc. Todos los derechos reservados.
          </span>
          <span>
            Desarrollado por{" "}
            <a
              href="https://valelee.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-yellow-300"
            >
              Valelee LLC
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
