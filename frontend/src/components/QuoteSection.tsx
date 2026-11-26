'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { submitInquiry } from '@/lib/api';

const quoteDetails = [
  {
    label: 'Fabricación bajo plano',
    value: 'STEP, IGES, DXF o muestra física',
  },
  {
    label: 'Equipos y suministros',
    value: 'Cocinas inox 304, herramientas y EPP',
  },
  {
    label: 'Tiempo de respuesta',
    value: 'Menos de 24 horas hábiles',
  },
];

export default function QuoteSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Maquinado en CNC',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await submitInquiry(formData);
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="cotizador" className="py-20 sm:py-24 bg-[#070c14] border-t border-stark-dark-border">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Blue Info Panel (5 cols) */}
          <div className="bj-rev lg:col-span-5 bg-[#1B578E] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2.5">
                Cotización Inmediata
              </div>
              <h2 className="bj-mask text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-tight text-white mb-4">
                <span className="bj-ln" style={{ ['--ln' as string]: 0 }}>
                  <span>Impulsa tu Proyecto</span>
                </span>
                <span className="bj-ln" style={{ ['--ln' as string]: 1 }}>
                  <span className="text-[#F9B233]">Industrial</span>
                </span>
              </h2>
              <p className="bj-rev d1 text-sm sm:text-[15px] leading-relaxed text-white/85">
                Envíanos las especificaciones de tus piezas, planos, cantidades o requerimientos de cocina y suministros. Nuestro equipo técnico responderá en menos de 24 horas.
              </p>

              <dl className="mt-8">
                <div className="bj-rule h-px bg-white/25" />
                {quoteDetails.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`bj-rev d${idx + 2} flex items-center justify-between gap-4 py-3.5 border-b border-white/25 text-xs sm:text-sm`}
                  >
                    <dt className="font-bold uppercase tracking-wider text-white">{row.label}</dt>
                    <dd className="font-medium text-right text-white/90">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bj-rev d4 mt-8 pt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                Atención Directa
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-base sm:text-lg font-black uppercase">
                <a href="tel:8441003527" className="hover:text-[#F9B233] transition-colors">
                  844.100.35.27
                </a>
                <span className="text-white/40">•</span>
                <a
                  href="mailto:contacto@starksupplies.mx"
                  className="text-sm sm:text-base font-bold lowercase hover:text-[#F9B233] transition-colors"
                >
                  contacto@starksupplies.mx
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Panel (7 cols) */}
          <div className="bj-rev d1 lg:col-span-7 bg-[#0c1626] border border-stark-dark-border p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            {submitted ? (
              <div className="py-12 flex flex-col items-start max-w-lg">
                <div className="w-12 h-12 bg-[#F9B233] text-slate-950 flex items-center justify-center mb-5">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-3">
                  ¡Solicitud Recibida!
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Gracias por comunicarte con Stark Supplies. Un ingeniero o asesor especializado se pondrá en contacto contigo a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bj-btn-outline mt-7 inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent border border-white/40 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none cursor-pointer"
                >
                  <span>ENVIAR OTRA COTIZACIÓN</span>
                  <span className="bj-arr">→</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="bj-kick text-xs font-mono text-[#F9B233] uppercase tracking-[0.2em] mb-2">
                  Completa tus datos
                </div>

                <div className="bj-rev d1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nombre"
                      className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Correo"
                      className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="bj-rev d2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Teléfono / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Teléfono"
                      className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Empresa"
                      className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="bj-rev d3">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Servicio o Producto de Interés
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors"
                  >
                    <option value="Maquinado en CNC">Maquinado en CNC (Tornos y Fresas)</option>
                    <option value="Cocinas Industriales">Cocinas Industriales (Hornos, Refrigeración, Mobiliario)</option>
                    <option value="Venta de Equipos y Materiales Industriales">Venta de Equipos y Materiales Industriales</option>
                    <option value="Seguridad y EPP">Seguridad Industrial y EPP</option>
                    <option value="Servicio Mecánico Automotriz">Taller Mecánico Automotriz Especializado</option>
                  </select>
                </div>

                <div className="bj-rev d4">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Detalles del Proyecto / Requerimientos *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Detalles"
                    className="w-full px-4 py-3.5 rounded-none bg-[#070c14] border border-white/15 focus:border-[#F9B233] text-white text-sm outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="bj-rev d5 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bj-btn-solid w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-xs tracking-[0.14em] uppercase transition-colors rounded-none cursor-pointer disabled:opacity-50"
                  >
                    <span>{loading ? 'ENVIANDO SOLICITUD...' : 'ENVIAR SOLICITUD DE COTIZACIÓN'}</span>
                    <span className="bj-arr">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
