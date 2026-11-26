import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { starkData } from '@/data/starkData';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Servicios | Stark Supplies',
  description: 'Catálogo de servicios de maquinado en CNC, cocinas industriales, suministros y taller automotriz.',
};

export default function ServiciosPage() {
  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-24">
      <PageHero
        title={
          <>
            Nuestros <span className="text-[#F9B233]">Servicios</span>
          </>
        }
        subtitle="Ingeniería de mecanizado, suministros de planta, cocinas de alta exigencia y servicio automotriz con tecnología de vanguardia."
        imageAlt="Servicios Stark Supplies"
      />

      {/* Services Grid */}
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {starkData.services.map((service, idx) => (
            <div
              key={service.id}
              className={`bj-rev d${Math.min((idx % 2) + 1, 2)} group bg-[#0c1626] border border-stark-dark-border hover:border-[#F9B233]/70 transition-colors duration-500 flex flex-col justify-between`}
            >
              <div className="bj-media relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1626] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono text-[#F9B233] uppercase tracking-[0.16em] mb-2">
                    {service.headline}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">{service.excerpt}</p>

                  <ul className="space-y-2.5 mb-7">
                    {service.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                        <span className="w-5 h-5 bg-[#1B578E] text-[#F9B233] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
                  >
                    <span>VER FICHA TÉCNICA</span>
                    <span className="bj-arr">→</span>
                  </Link>
                  <Link
                    href="/contacto"
                    className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent border border-white/40 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none"
                  >
                    <span>COTIZAR</span>
                    <span className="bj-arr">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
