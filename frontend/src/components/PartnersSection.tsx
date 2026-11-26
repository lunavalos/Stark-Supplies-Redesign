'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { starkData } from '@/data/starkData';

export default function PartnersSection() {
  const { partners } = starkData;

  return (
    <section className="py-20 sm:py-24 bg-[#070c14] border-t border-stark-dark-border">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Header + Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-12">
          <div className="max-w-2xl">
            <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2.5">
              Confianza Industrial
            </div>
            <h2 className="bj-mask text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-tight">
              <span className="bj-ln">
                <span>
                  Nuestros <span className="text-[#F9B233]">Clientes</span>
                </span>
              </span>
            </h2>
            <p className="bj-rev d1 mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Empresas líderes en los sectores industrial, metalmecánico, biomédico y de suministros que confían en la precisión, calidad y puntualidad de Stark Supplies para respaldar sus operaciones.
            </p>
          </div>

          <div className="bj-rev d2 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contacto"
              className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
            >
              <span>COTIZAR UN PROYECTO</span>
              <span className="bj-arr">→</span>
            </Link>

            <Link
              href="/servicios"
              className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent border border-white/40 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none"
            >
              <span>VER NUESTROS SERVICIOS</span>
              <span className="bj-arr">→</span>
            </Link>
          </div>
        </div>

        <div className="bj-rule h-px bg-white/10" />

        {/* Full-Width 4-Column Architectural Partner Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {partners.map((partner, idx) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bj-rev d${idx + 1} group bg-[#0c1626] border border-stark-dark-border hover:border-[#F9B233]/70 transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between`}
            >
              {/* Logo Area */}
              <div className="p-8 sm:p-10 flex items-center justify-center bg-[#09111e] border-b border-white/10 min-h-[160px] overflow-hidden">
                <div className="relative w-40 h-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 90vw"
                    className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 brightness-110"
                  />
                </div>
              </div>

              {/* Brand Name & Role Footer */}
              <div className="p-5 sm:p-6 bg-[#1B578E]">
                <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white flex items-center justify-between gap-2">
                  <span>{partner.name}</span>
                  <span className="text-[#F9B233] text-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </h3>
                <p className="text-xs text-white/85 mt-1 leading-relaxed">
                  {partner.role}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
