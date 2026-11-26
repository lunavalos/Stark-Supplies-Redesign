import React from 'react';
import Image from 'next/image';
import { Target, Eye } from 'lucide-react';
import { starkData } from '@/data/starkData';

export const metadata = {
  title: 'Nosotros | Stark Supplies',
  description: 'Conoce la historia, visión, misión, clientes y tecnología de maquinados CNC de Stark Supplies.',
};

const clientDetails: Record<string, string> = {
  'Geeesy Tools & More':
    'Empresa enfocada en herramientas de corte, herramentales de precisión y suministros técnicos para procesos de manufactura e industria metalmecánica.',
  'Ingenio Biomédico':
    'Compañía especializada en soluciones de tecnología e ingeniería biomédica, equipamiento clínico y soporte técnico hospitalario de alta exigencia.',
  Orthomaster:
    'Empresa líder en equipamiento e instrumental médico certificado de alta tecnología enfocado en traumatología, ortopedia, columna y rehabilitación.',
  'P&R Industrial':
    'Firma dedicada al abastecimiento industrial de insumos, refacciones, componentes neumáticos, medición y materiales para líneas de producción.',
};

export default function NosotrosPage() {
  const { about, partners } = starkData;

  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-24">
      {/* Page Hero */}
      <div className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden border-b border-stark-dark-border">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/internal-banner.webp"
            alt="Nosotros Stark Supplies"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070c14] via-[#070c14]/80 to-transparent" />
        </div>

        <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center">
          <h1 className="bj-mask text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-4">
            <span className="bj-ln">
              <span>
                Somos <span className="text-[#F9B233]">Stark Supplies</span>
              </span>
            </span>
          </h1>
          <p className="bj-rev d1 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
            {about.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-20 sm:mb-24">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h2 className="bj-mask text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-tight">
                <span className="bj-ln" style={{ ['--ln' as string]: 0 }}>
                  <span>Experiencia, Innovación y</span>
                </span>
                <span className="bj-ln" style={{ ['--ln' as string]: 1 }}>
                  <span className="text-[#F9B233]">Alta Precisión</span>
                </span>
              </h2>
              <p className="bj-rev d1 text-slate-200 leading-relaxed text-sm sm:text-base">
                {about.description}
              </p>
              <p className="bj-rev d2 text-slate-400 leading-relaxed text-sm sm:text-[15px]">
                {about.extendedDescription}
              </p>
            </div>

            <div className="bj-rev d3 p-6 sm:p-8 rounded-none bg-[#0c1626] border border-stark-dark-border border-l-4 border-l-[#F9B233]">
              <h3 className="text-xs sm:text-sm font-black text-[#F9B233] uppercase tracking-[0.16em] mb-2.5">
                Política de Calidad y Servicio
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {about.policy}
              </p>
            </div>
          </div>

          <div className="bj-rev d1 bj-media lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] rounded-none overflow-hidden border border-stark-dark-border bg-[#0c1626]">
            <Image
              src="/images/pexels-daniel-smyth-83914874-8865187.webp"
              alt="Planta de manufactura"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Mission & Vision Grid (Both containers matching color) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-20 sm:mb-24 items-stretch">
          <div className="bj-rev rounded-none bg-[#1B578E] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-none bg-[#F9B233] text-slate-950 flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="bj-mask text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-4">
                <span className="bj-ln">
                  <span>Nuestra Misión</span>
                </span>
              </h3>
              <div className="bj-rule h-px bg-white/25 mb-5" />
              <p className="text-white/90 text-sm sm:text-[15px] leading-relaxed">
                {about.mission}
              </p>
            </div>
          </div>

          <div className="bj-rev d1 rounded-none bg-[#1B578E] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-none bg-[#F9B233] text-slate-950 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="bj-mask text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-4">
                <span className="bj-ln">
                  <span>Nuestra Visión</span>
                </span>
              </h3>
              <div className="bj-rule h-px bg-white/25 mb-5" />
              <p className="text-white/90 text-sm sm:text-[15px] leading-relaxed">
                {about.vision}
              </p>
            </div>
          </div>
        </div>

        {/* Clients Section */}
        <div className="pt-16 sm:pt-20 border-t border-stark-dark-border">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2.5">
              Confianza y Trayectoria
            </div>
            <h2 className="bj-mask text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-tight">
              <span className="bj-ln">
                <span>
                  Nuestros <span className="text-[#F9B233]">Clientes</span>
                </span>
              </span>
            </h2>
            <p className="bj-rev d1 mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Empresas líderes en los sectores industrial, metalmecánico, biomédico y de suministros que depositan su confianza en Stark Supplies para la fabricación de componentes y soluciones a medida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {partners.map((partner, idx) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bj-rev d${Math.min(idx + 1, 4)} group bg-[#0c1626] border border-stark-dark-border hover:border-[#F9B233]/70 transition-all duration-500 flex flex-col sm:flex-row items-stretch`}
              >
                {/* Logo Box */}
                <div className="sm:w-52 shrink-0 p-8 bg-[#09111e] border-b sm:border-b-0 sm:border-r border-white/10 flex items-center justify-center">
                  <div className="relative w-36 h-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      sizes="180px"
                      className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 brightness-110"
                    />
                  </div>
                </div>

                {/* Client Info */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-[#F9B233] uppercase tracking-[0.16em] mb-1.5">
                      {partner.role}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-2.5 flex items-center justify-between gap-2">
                      <span>{partner.name}</span>
                      <span className="text-[#F9B233] text-base transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {clientDetails[partner.name] || partner.role}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 group-hover:text-[#F9B233] transition-colors">
                    Visitar sitio oficial →
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
