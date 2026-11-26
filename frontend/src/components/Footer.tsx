import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Linkedin, Phone } from 'lucide-react';
import { starkData } from '@/data/starkData';

export default function Footer() {
  const { company } = starkData;

  return (
    <footer className="bg-[#050910] text-white pt-16 sm:pt-20 pb-10 border-t border-stark-dark-border">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Two-Column Architectural Layout (Same structure, updated index style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-12 items-stretch">
          {/* Left Card: Site Navigation & Socials (7 cols) */}
          <div className="bj-rev lg:col-span-7 bg-[#0c1626] border border-stark-dark-border p-8 sm:p-10 flex flex-col justify-between rounded-none">
            <div>
              <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2">
                Navegación
              </div>
              <h3 className="bj-mask text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-6">
                <span className="bj-ln">
                  <span>
                    Explora <span className="text-[#F9B233]">Stark Supplies</span>
                  </span>
                </span>
              </h3>

              <div className="bj-rule h-px bg-white/10 mb-6" />

              {/* Links Sections */}
              <div className="bj-rev d1 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#F9B233] mb-4">
                    Plan del Sitio
                  </h4>
                  <ul className="space-y-2.5 text-xs font-bold uppercase tracking-wider text-slate-200">
                    <li>
                      <Link href="/" className="hover:text-[#F9B233] transition-colors">
                        Inicio
                      </Link>
                    </li>
                    <li>
                      <Link href="/nosotros" className="hover:text-[#F9B233] transition-colors">
                        Nosotros
                      </Link>
                    </li>
                    <li>
                      <Link href="/servicios/maquinado-en-cnc" className="hover:text-[#F9B233] transition-colors">
                        Maquinados CNC
                      </Link>
                    </li>
                    <li>
                      <Link href="/servicios/cocinas-industriales" className="hover:text-[#F9B233] transition-colors">
                        Cocinas Industriales
                      </Link>
                    </li>
                    <li>
                      <Link href="/servicios" className="hover:text-[#F9B233] transition-colors">
                        Catálogo de Servicios
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog" className="hover:text-[#F9B233] transition-colors">
                        Blog & Noticias
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#F9B233] mb-4">
                    Enlaces Útiles
                  </h4>
                  <ul className="space-y-2.5 text-xs font-bold uppercase tracking-wider text-slate-200">
                    <li>
                      <Link href="/contacto" className="hover:text-[#F9B233] transition-colors">
                        Contáctanos
                      </Link>
                    </li>
                    <li>
                      <Link href="/aviso-de-privacidad" className="hover:text-[#F9B233] transition-colors">
                        Aviso de Privacidad
                      </Link>
                    </li>
                    <li>
                      <Link href="/#cotizador" className="hover:text-[#F9B233] transition-colors">
                        Cotizador en Línea
                      </Link>
                    </li>
                    <li>
                      <a href="tel:8441003527" className="hover:text-[#F9B233] transition-colors">
                        Llamar a Planta ({company.phone})
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="bj-rev d2 pt-6 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 block mb-2.5">
                  Síguenos
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={company.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-none bg-[#070c14] hover:bg-[#F9B233] hover:border-[#F9B233] hover:text-slate-950 text-white flex items-center justify-center transition-colors border border-white/15"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={company.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-none bg-[#070c14] hover:bg-[#F9B233] hover:border-[#F9B233] hover:text-slate-950 text-white flex items-center justify-center transition-colors border border-white/15"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={company.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-none bg-[#070c14] hover:bg-[#F9B233] hover:border-[#F9B233] hover:text-slate-950 text-white flex items-center justify-center transition-colors border border-white/15"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={company.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-none bg-[#070c14] hover:bg-[#F9B233] hover:border-[#F9B233] hover:text-slate-950 text-white flex items-center justify-center transition-colors border border-white/15"
                    aria-label="WhatsApp"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="sm:text-right text-xs text-slate-400">
                <span className="text-white font-bold uppercase tracking-wider block">
                  {company.legalName}
                </span>
                <div className="mt-0.5">Saltillo, Coahuila</div>
              </div>
            </div>
          </div>

          {/* Right Card: Brand + Contact Information (5 cols) */}
          <div className="bj-rev d1 lg:col-span-5 bg-[#1B578E] text-white p-8 sm:p-10 flex flex-col justify-between rounded-none">
            <div>
              {/* Header: Escudo + Wordmark */}
              <div className="flex items-center gap-3.5 mb-8">
                <div className="relative w-11 h-13 shrink-0">
                  <Image
                    src="/images/stark-supplies-slw-escudo.webp"
                    alt="Stark Supplies"
                    width={44}
                    height={52}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-white tracking-wider uppercase">
                    STARK SUPPLIES
                  </h4>
                  <div className="text-[11px] font-mono text-[#F9B233] tracking-[0.2em] uppercase">
                    SALTILLO • COAHUILA
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div>
                <div className="bj-rule h-px bg-white/25" />
                <div className="bj-rev d2 py-3.5 border-b border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm">
                  <span className="font-bold uppercase tracking-wider text-white/80">Teléfono</span>
                  <a
                    href="tel:8441003527"
                    className="font-black uppercase tracking-wider text-white hover:text-[#F9B233] transition-colors"
                  >
                    {company.phone}
                  </a>
                </div>

                <div className="bj-rev d3 py-3.5 border-b border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm">
                  <span className="font-bold uppercase tracking-wider text-white/80">Correo</span>
                  <a
                    href={`mailto:${company.email}`}
                    className="font-bold text-white hover:text-[#F9B233] transition-colors"
                  >
                    {company.email}
                  </a>
                </div>

                <div className="bj-rev d4 py-3.5 border-b border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm">
                  <span className="font-bold uppercase tracking-wider text-white/80">Horario</span>
                  <span className="font-medium text-white">{company.hours}</span>
                </div>
              </div>
            </div>

            <div className="bj-rev d4 pt-6 mt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 mb-1">
                Dirección de Planta
              </div>
              <p className="text-sm font-bold text-white leading-relaxed">
                {company.address}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="bj-rule h-px bg-white/10" />
        <div className="bj-rev d2 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {company.legalName} Todos los derechos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-8 font-bold uppercase tracking-wider text-[11px]">
            <Link href="/aviso-de-privacidad" className="text-slate-300 hover:text-[#F9B233] transition-colors">
              Aviso de Privacidad
            </Link>
            <a
              href="https://lunavalos.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1.5 text-slate-300 hover:text-[#F9B233] transition-colors"
              aria-label="Desarrollado por LunAvalos Digital House"
            >
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase leading-none">
                Desarrollado por
              </span>
              <Image
                src="/images/credits-logo.webp"
                alt="LunAvalos Digital House"
                width={105}
                height={42}
                className="object-contain opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
