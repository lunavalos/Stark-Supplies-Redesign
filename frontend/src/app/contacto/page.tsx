import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { starkData } from '@/data/starkData';
import QuoteSection from '@/components/QuoteSection';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Contacto | Stark Supplies',
  description: 'Comunícate con Stark Supplies en Saltillo, Coahuila. Teléfono, correo y formulario de cotización directa.',
};

export default function ContactoPage() {
  const { company } = starkData;

  const infoCards = [
    {
      icon: Phone,
      label: 'Teléfono Directo',
      value: company.phone,
      href: 'tel:8441003527',
    },
    {
      icon: Mail,
      label: 'Correo Electrónico',
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: MapPin,
      label: 'Planta & Oficinas',
      value: company.address,
    },
    {
      icon: Clock,
      label: 'Horario Laboral',
      value: company.hours,
    },
  ];

  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-24">
      <PageHero
        title={
          <>
            <span className="text-[#F9B233]">Contáctanos</span>
          </>
        }
        subtitle="Estamos listos para atender los requerimientos de mecanizado CNC, equipamiento y suministros para tu empresa."
        imageAlt="Contacto Stark Supplies"
      />

      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-5 sm:mb-6">
          {infoCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className={`bj-rev d${idx + 1} p-7 sm:p-8 bg-[#0c1626] border border-stark-dark-border hover:border-[#F9B233]/70 transition-colors duration-500 flex flex-col justify-between min-h-[200px]`}
              >
                <div className="w-12 h-12 bg-[#1B578E] text-[#F9B233] flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#F9B233] block mb-2">
                    {card.label}
                  </span>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="text-base sm:text-lg font-black uppercase tracking-tight text-white hover:text-[#F9B233] transition-colors break-all"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="text-sm font-bold text-white leading-relaxed">{card.value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Map / Location Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-16 sm:mb-24 items-stretch">
          <div className="bj-rev lg:col-span-5 bg-[#1B578E] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2.5">
                Ubicación Estratégica
              </div>
              <h2 className="bj-mask text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4">
                <span className="bj-ln">
                  <span>Saltillo, Coahuila</span>
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed">
                Ubicados en uno de los centros metalmecánicos e industriales más importantes del norte de México, lo que nos permite tiempos de respuesta inmediata para plantas del clúster automotriz y aeroespacial.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="https://maps.google.com/?q=Ave.+Central+1850+Col.+Vista+Hermosa+Saltillo+Coahuila"
                target="_blank"
                rel="noreferrer"
                className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
              >
                <span>ABRIR EN GOOGLE MAPS</span>
                <span className="bj-arr">→</span>
              </a>
            </div>
          </div>

          <div className="bj-rev d1 lg:col-span-7 relative min-h-[320px] bg-[#0c1626] border border-stark-dark-border flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-14 h-14 bg-[#F9B233] text-slate-950 flex items-center justify-center mx-auto mb-5">
                <MapPin className="w-7 h-7" />
              </div>
              <div className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
                Ave. Central #1850, Col. Vista Hermosa
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-2">
                C.P. 25010 • Saltillo, Coahuila, México
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Form */}
      <QuoteSection />
    </div>
  );
}
