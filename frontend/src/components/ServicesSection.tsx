import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

const serviceHighlights = [
  {
    title: 'Maquinado en CNC:',
    detail:
      'Fabricación de piezas a medida, prototipos y series de alta repetición con tornos y fresadoras computarizadas de última generación.',
  },
  {
    title: 'Cocinas Industriales:',
    detail:
      'Hornos de convección, refrigeración comercial y mobiliario sanitario en acero inoxidable para restaurantes, hoteles y comedores.',
  },
  {
    title: 'Materiales y Suministros Industriales:',
    detail:
      'Herramientas de corte, insumos de soldadura, abrasivos, lubricantes solubles y tornillería especializada para planta.',
  },
  {
    title: 'Comercio, EPP y Taller Automotriz:',
    detail:
      'Equipos de protección personal bajo norma, señalización, mobiliario corporativo y servicio mecánico con diagnóstico computarizado.',
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-[#0a1220] relative border-t border-stark-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="bj-mask text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            <span className="bj-ln">
              <span>Nuestros Servicios</span>
            </span>
          </h2>
          <p className="bj-rev d1 mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Maquinados de precisión micrométrica, equipamiento gastronómico de alto rendimiento, suministros de planta y servicio automotriz especializado.
          </p>
        </div>

        {/* Single Unified Services Card */}
        <div className="bj-rev rounded-[32px] bg-gradient-to-br from-[#0c1626] to-[#070e1a] border border-stark-dark-border p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="bj-kick text-xs font-mono text-stark-gold tracking-widest uppercase mb-2">
                  Alta precisión, equipamiento y abastecimiento continuo
                </div>
                <h3 className="bj-mask text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-4">
                  <span className="bj-ln" style={{ ['--ln' as string]: 0 }}>
                    <span>Soluciones Integrales en un</span>
                  </span>
                  <span className="bj-ln" style={{ ['--ln' as string]: 1 }}>
                    <span>Solo lugar</span>
                  </span>
                </h3>
                <p className="bj-rev d1 text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  En Stark Supplies integramos nuestras líneas de manufactura y suministro para respaldar tu operación de principio a fin, garantizando materiales certificados, entregas puntuales y atención técnica especializada.
                </p>

                {/* Unified Summary of All 4 Services */}
                <div className="space-y-3 mb-8">
                  {serviceHighlights.map((item, idx) => (
                    <div key={item.title} className={`bj-rev d${Math.min(idx + 2, 5)} flex items-start gap-3`}>
                      <div className="w-5 h-5 rounded-full bg-stark-blue/40 border border-stark-blue/60 flex items-center justify-center shrink-0 mt-0.5 text-stark-gold">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        <strong className="text-white font-bold">{item.title}</strong> {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div>
                <div className="bj-rule h-px bg-white/10 mb-6" />
                <div className="bj-rev d4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/servicios"
                    className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
                  >
                    <span>VER TODOS LOS SERVICIOS</span>
                    <span className="bj-arr">→</span>
                  </Link>

                  <Link
                    href="/contacto"
                    className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent border border-white/40 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none"
                  >
                    <span>SOLICITAR COTIZACIÓN</span>
                    <span className="bj-arr">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Media Column (5 cols) */}
            <div className="bj-rev d2 bj-media lg:col-span-5 relative min-h-[320px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/AdobeStock_1113267945.webp"
                alt="Servicios integrales Stark Supplies"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover brightness-95"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
