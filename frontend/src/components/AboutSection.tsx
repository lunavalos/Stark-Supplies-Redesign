'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { starkData } from '@/data/starkData';

export default function AboutSection() {
  const { about, company } = starkData;

  const infoRows = [
    { label: 'Precisión CNC', value: about.stats[0].value },
    { label: 'Sectores clave', value: about.stats[1].value },
    { label: 'Calidad y garantía', value: about.stats[2].value },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#070c14] relative overflow-hidden">
      {/* Same container width as the header / rest of the site */}
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Centered title with Blum Jeffrey masked line slide-up */}
        <h2 className="bj-mask text-center text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-10 sm:mb-14">
          <span className="bj-ln">
            <span>
              Somos <span className="text-[#F9B233]">Stark Supplies</span>
            </span>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Left: solid blue card */}
          <div className="bj-rev bg-[#1B578E] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <h3 className="bj-mask text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-tight mb-4 text-white">
                <span className="bj-ln" style={{ ['--ln' as string]: 0 }}>
                  <span>Maquinados industriales de</span>
                </span>
                <span className="bj-ln" style={{ ['--ln' as string]: 1 }}>
                  <span className="text-[#F9B233]">alta precisión</span>
                </span>
              </h3>
              <p className="bj-rev d1 text-sm sm:text-[15px] leading-relaxed text-white/85">
                {about.description}
              </p>

              <dl className="mt-6">
                <div className="bj-rule h-px bg-white/25" />
                {infoRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`bj-rev d${idx + 2} flex items-center justify-between gap-4 py-3 border-b border-white/25 text-xs sm:text-sm`}
                  >
                    <dt className="font-bold uppercase tracking-wider text-white">{row.label}</dt>
                    <dd className="font-medium text-right text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bj-rev d4 mt-8">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                Ubicación
              </div>
              <div className="text-lg sm:text-xl font-black uppercase mb-5">Saltillo, Coahuila</div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/nosotros"
                  className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
                >
                  <span>CONOCER MÁS</span>
                  <span className="bj-arr">→</span>
                </Link>
                <Link
                  href="/contacto"
                  className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent border border-white/60 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none"
                >
                  <span>SOLICITAR COTIZACIÓN</span>
                  <span className="bj-arr">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right: photo with Blum Jeffrey scale settle & hover zoom */}
          <div className="bj-rev d1 bj-media relative min-h-[320px] md:min-h-full overflow-hidden bg-[#0c1626]">
            <Image
              src="/images/AdobeStock_612359052.webp"
              alt={`Taller de manufactura ${company.name}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B578E]/40 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
