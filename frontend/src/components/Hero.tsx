'use client';

import React from 'react';
import Link from 'next/link';
import Ticker from './Ticker';

export default function Hero() {
  return (
    <section className="relative h-screen h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#070c14] text-white">
      {/* Background Video with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0" data-hero-zoom>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 brightness-75 contrast-110"
        >
          <source src="/video/hero-banner.webm" type="video/webm" />
          <source src="/video/4941355-hd_1920_1080_25fps.webm" type="video/webm" />
        </video>
        {/* Radial and linear overlays for cinematic readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070c14] via-[#070c14]/60 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stark-blue/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Top spacer for navbar */}
      <div className="w-full h-14 sm:h-16 shrink-0" />

      {/* Hero Content (Positioned slightly below center as calibrated) */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center my-auto pt-16 sm:pt-32">
        {/* Title Structure: 3 masked lines with staggered Blum Jeffrey curtain slide-up */}
        <h1 className="flex flex-col items-center">
          {/* Line 1: White uppercase tracking-widest */}
          <span data-hero-line="0" className="bj-hero-line">
            <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-extrabold text-white uppercase tracking-[0.14em] sm:tracking-[0.2em] drop-shadow-md">
              SOLUCIONES INTEGRALES
            </span>
          </span>

          {/* Line 2: Giant Punchy Yellow (STARK SUPPLIER) */}
          <span data-hero-line="1" className="bj-hero-line my-1 sm:my-1.5">
            <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#F9B233] uppercase tracking-tight">
              STARK SUPPLIER
            </span>
          </span>

          {/* Line 3: Exact same font size and style as Line 1 */}
          <span data-hero-line="2" className="bj-hero-line">
            <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-extrabold text-white uppercase tracking-[0.14em] sm:tracking-[0.2em] drop-shadow-md">
              PARA LA INDUSTRIA Y EL COMERCIO
            </span>
          </span>
        </h1>

        {/* Short subtitle */}
        <p
          data-hero-sub
          className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-slate-300 max-w-md font-normal leading-relaxed"
        >
          Maquinados CNC de alta precisión, equipos y suministros.
        </p>

        {/* Action Buttons: Rectangular style with Blum Jeffrey interactive hover */}
        <div
          data-hero-cta
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {/* Primary Button: Solid Yellow Rectangle */}
          <Link
            href="/servicios"
            className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 font-bold text-[10px] sm:text-[11px] tracking-[0.12em] uppercase transition-all duration-200 active:scale-95 rounded-none border border-[#F9B233] shadow-[0_0_20px_rgba(249,178,51,0.25)] hover:shadow-[0_0_25px_rgba(249,178,51,0.45)]"
          >
            <span>EXPLORAR SERVICIOS</span>
            <span className="bj-arr text-sm font-bold">→</span>
          </Link>

          {/* Secondary Button: Transparent Outline Rectangle with horizontal fill sweep */}
          <Link
            href="/contacto"
            className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-transparent border border-white/40 text-white font-bold text-[10px] sm:text-[11px] tracking-[0.12em] uppercase active:scale-95 rounded-none"
          >
            <span>SOLICITAR COTIZACIÓN</span>
            <span className="bj-arr text-sm font-bold">→</span>
          </Link>
        </div>
      </div>

      {/* Ticker at the EXACT bottom edge of the screen */}
      <div data-hero-ticker className="relative z-20 w-full shrink-0">
        <Ticker />
      </div>
    </section>
  );
}
