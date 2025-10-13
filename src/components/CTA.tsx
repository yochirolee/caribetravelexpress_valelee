// src/components/CTA.tsx
'use client';

import Link from 'next/link';

export default function CTA() {
  // Texto prellenado para WhatsApp (URL-encoded)
  const waText =
    'Hola,%20me%20gustaría%20hablar%20con%20un%20experto%20sobre%20un%20envío%20marítimo.%20Mi%20nombre%20es%20[su%20nombre]%20y%20mi%20teléfono%20es%20[su%20teléfono].';

  return (
    <section aria-labelledby="cta-title" className="relative isolate bg-slate-800">
      {/* Fondo opcional: /public/images/cta-bg.jpg
      <div className="absolute inset-0 -z-10 bg-[url('/images/cta-bg.jpg')] bg-cover bg-center" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden="true" />
      */}

      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-xl bg-slate-100/90 p-6 shadow-lg ring-1 ring-black/10 backdrop-blur sm:p-8">
          <div className="text-center">
            <h2 id="cta-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              ¿Listo para enviar su carga?
            </h2>
            <p className="mt-2 text-base text-slate-700 sm:text-lg">
              Obtenga una cotización personalizada para sus necesidades de transporte marítimo.
              Nuestro equipo de expertos está listo para ayudarle.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              {/* Lleva a la sección de contacto real */}
              <Link
                href="tel:+13058513004"
                aria-label="Ir a la sección de contacto para solicitar una cotización"
                className="w-full sm:w-auto rounded-md bg-yellow-700 px-5 py-3 text-center text-sm font-semibold text-white shadow hover:bg-yellow-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
              >
                Solicitar Cotización
              </Link>

              {/* WhatsApp directo con mensaje prellenado */}
              <a
                href={`https://wa.me/13058513004?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir WhatsApp para hablar con un experto"
                className="w-full sm:w-auto rounded-md border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                Hablar con un Experto
              </a>
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
}
