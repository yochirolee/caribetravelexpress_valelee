import Image from "next/image";

export default function OurServices() {
  return (
    <section id="servicios" className="relative overflow-hidden bg-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-16 px-6 py-20 lg:grid-cols-2 lg:px-8">
        {/* Texto */}
        <div className="lg:pr-8">
          <div className="lg:max-w-xl">
            <p className="text-sm font-semibold text-amber-400 tracking-wider">
              Nuestros Servicios Principales
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Soluciones completas de transporte marítimo
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              Ofrecemos soluciones completas de transporte marítimo adaptadas a las
              necesidades específicas del comercio caribeño y latinoamericano.
            </p>

            <dl className="mt-10 space-y-8">
              {/* 1 */}
              <div className="relative flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/20 ring-1 ring-amber-400/40">
                  <span className="text-sm font-semibold text-amber-300">1</span>
                </div>
                <div>
                  <dt className="text-lg font-semibold text-white">
                    Transporte de Contenedores
                  </dt>
                  <dd className="mt-1 text-slate-300">
                    Servicios especializados en el manejo y transporte de contenedores
                    con las más altas normas de seguridad y eficiencia.
                  </dd>
                </div>
              </div>

              {/* 2 */}
              <div className="relative flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/20 ring-1 ring-amber-400/40">
                  <span className="text-sm font-semibold text-amber-300">2</span>
                </div>
                <div>
                  <dt className="text-lg font-semibold text-white">
                    Carga Especializada
                  </dt>
                  <dd className="mt-1 text-slate-300">
                    Manejo experto de mercancías especiales, productos perecederos y
                    cargas que requieren condiciones específicas de transporte.
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative">
          <div className="relative aspect-[4/3] w-full rounded-2xl ring-1 ring-white/10 overflow-hidden shadow-2xl">
            <Image
              src="/images/ship.jpg"
              alt="Buque de carga navegando"
              fill
              priority
              className="object-cover"
            />
            {/* overlay sutil para contraste */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 via-slate-900/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
