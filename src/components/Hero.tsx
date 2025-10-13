// src/components/Hero.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Anchor } from "lucide-react";

type NavItem = { name: string; href: string };

const navigation: NavItem[] = [
  { name: "Servicios", href: "#servicios" },
  { name: "Cobertura", href: "#cobertura" },
  { name: "Contacto", href: "#contacto" },

];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Utilidad: decide si usar <a> o <Link>
  const NavLink = ({ item, className = "" }: { item: NavItem; className?: string }) => {
    const isExternal = item.href.startsWith("tel:") || item.href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a href={item.href} className={className} aria-label={item.name}>
          {item.name}
        </a>
      );
    }
    return (
      <Link href={item.href} className={className} aria-label={item.name}>
        {item.name}
      </Link>
    );
  };

  return (
    <div className="relative bg-white">
      {/* ===== Navbar ===== */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-7xl items-center justify-between p-5 lg:px-8"
        >
          <div className="flex lg:flex-1 items-center gap-3">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2" aria-label="Ir al inicio">
              <span className="sr-only">Caribe Travel Express</span>
              <Anchor className="h-8 w-8 text-white" />
              <span className="font-semibold tracking-tight text-white">
                Caribe Travel Express
              </span>
            </Link>
          </div>

          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
              aria-label="Abrir menú"
            >
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                item={item}
                className="text-sm font-medium text-white/90 hover:text-white"
              />
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <a
              href="tel:+13058513004"
              aria-label="Llamar para solicitar cotización"
              className="inline-flex items-center rounded-md bg-yellow-700 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-yellow-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
            >
              Solicitar Cotización
            </a>
          </div>
        </nav>

        {/* Mobile drawer */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-50 bg-black/40" aria-hidden="true" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-slate-900 text-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2" aria-label="Ir al inicio">
                <span className="sr-only">Caribe Travel Express</span>
                <Anchor className="h-8 w-8 text-white" />
                <span className="font-semibold tracking-tight">Caribe Travel</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-white"
                aria-label="Cerrar menú"
              >
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>

            <div className="mt-6 space-y-1">
              {navigation.map((item) => {
                const isExternal = item.href.startsWith("tel:") || item.href.startsWith("mailto:");
                const commonClasses =
                  "block rounded-lg px-3 py-2 text-base font-medium hover:bg-white/10";
                return isExternal ? (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={commonClasses}
                    aria-label={item.name}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={commonClasses}
                    aria-label={item.name}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <a
                href="tel:+13058513004"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Llamar para solicitar cotización"
                className="mt-2 block rounded-lg bg-yellow-700 px-3 py-2.5 text-center text-base font-semibold text-white hover:bg-yellow-800"
              >
                Solicitar Cotización
              </a>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      {/* ===== Hero ===== */}
      <div className="relative isolate px-6 pt-24 pb-20 sm:pt-32 lg:pt-36 lg:px-8">
        {/* Fondo foto */}
        <Image
          src="/images/ocean2.png"
          alt="Olas del Caribe"
          fill
          priority
          className="absolute inset-0 -z-10 object-cover object-left md:object-center"
        />
        {/* Overlay fuerte para contraste */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />

        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
            Caribe Travel Express and Services Inc
          </p>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] sm:text-6xl">
            Conectamos el Caribe
            <span className="block text-white/90">con Latinoamérica</span>
          </h1>

          <p className="mt-6 text-lg text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            Caribe Travel Express and Services Inc, es su socio confiable para el
            transporte marítimo de carga entre el Caribe y América Latina, ofreciendo
            soluciones logísticas integrales.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="tel:+13058513004"
              aria-label="Llamar para solicitar cotización"
              className="w-full sm:w-auto rounded-md bg-yellow-700 px-5 py-3 text-center text-sm font-semibold text-white shadow hover:bg-yellow-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
            >
              Solicitar Cotización
            </a>
            <Link
              href="#cobertura"
              className="w-full sm:w-auto rounded-md border border-white/70 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              Ver Rutas
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
