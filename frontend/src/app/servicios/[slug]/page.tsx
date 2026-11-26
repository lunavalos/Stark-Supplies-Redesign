import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { starkData } from '@/data/starkData';
import PageHero from '@/components/PageHero';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return starkData.services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = starkData.services.find((s) => s.slug === slug);
  if (!service) return { title: 'Servicio no encontrado | Stark Supplies' };
  return {
    title: `${service.title} | Stark Supplies`,
    description: service.excerpt,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = starkData.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = starkData.services.filter((s) => s.slug !== slug);

  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-24">
      <PageHero
        title={service.title}
        subtitle={service.description}
        image={service.image}
        imageAlt={service.title}
      />

      {/* Main Details Section */}
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16 pb-16 sm:pb-24">
        <Link
          href="/servicios"
          className="bj-rev inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 hover:text-[#F9B233] transition-colors mb-10"
        >
          <span>←</span>
          <span>Volver al catálogo de servicios</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Details (8 cols) */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            {/* Features Card */}
            <div className="bj-rev bg-[#0c1626] border border-stark-dark-border p-8 sm:p-10">
              <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-2.5">
                {service.headline}
              </div>
              <h2 className="bj-mask text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mb-6">
                <span className="bj-ln">
                  <span>
                    Capacidades y <span className="text-[#F9B233]">Características</span>
                  </span>
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 bg-[#070e1a] border border-white/10"
                  >
                    <span className="w-5 h-5 bg-[#1B578E] text-[#F9B233] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials (if available) */}
            {service.materials && service.materials.length > 0 && (
              <div className="bj-rev bg-[#1B578E] text-white p-8 sm:p-10">
                <h2 className="bj-mask text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mb-6">
                  <span className="bj-ln">
                    <span>Materiales y Aleaciones Trabajadas</span>
                  </span>
                </h2>
                <div className="bj-rule h-px bg-white/25" />
                <div>
                  {service.materials.map((mat, i) => (
                    <div key={i} className="py-4 border-b border-white/25">
                      <h3 className="text-sm font-black uppercase tracking-wider text-[#F9B233] mb-1">
                        {mat.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">{mat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Products */}
            {service.products && (
              <div className="bj-rev bg-[#0c1626] border border-stark-dark-border p-8 sm:p-10">
                <h2 className="bj-mask text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mb-6">
                  <span className="bj-ln">
                    <span>
                      Gama de <span className="text-[#F9B233]">Equipos Disponibles</span>
                    </span>
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.products.map((prod, i) => (
                    <div
                      key={i}
                      className="p-4 bg-[#070e1a] border border-white/10 text-xs sm:text-sm text-slate-200 flex items-start gap-3"
                    >
                      <span className="w-2 h-2 bg-[#F9B233] shrink-0 mt-1.5" />
                      <span className="leading-relaxed">{prod}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Subsections */}
            {service.subsections &&
              service.subsections.map((sub, idx) => (
                <div
                  key={idx}
                  className={`bj-rev d${Math.min(idx + 1, 3)} bg-[#0c1626] border border-stark-dark-border p-8 sm:p-10`}
                >
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight mb-5">
                    {sub.title}
                  </h3>
                  <ul className="space-y-3">
                    {sub.items.map((it, j) => (
                      <li key={j} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <span className="w-5 h-5 bg-[#1B578E] text-[#F9B233] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="leading-relaxed">{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-5 sm:space-y-6">
            {/* Quick Contact Box */}
            <div className="bj-rev d1 bg-[#1B578E] text-white p-7 sm:p-9">
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-3">
                ¿Necesitas cotizar este <span className="text-[#F9B233]">servicio</span>?
              </h3>
              <p className="text-xs sm:text-sm text-white/85 mb-7 leading-relaxed">
                Contacta directamente a nuestra oficina técnica o envíanos un WhatsApp para una atención ágil.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contacto"
                  className="bj-btn-solid inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 border border-[#F9B233] font-bold text-[11px] tracking-[0.12em] uppercase transition-colors rounded-none"
                >
                  <span>SOLICITAR COTIZACIÓN</span>
                  <span className="bj-arr">→</span>
                </Link>
                <a
                  href="https://wa.me/528441003527"
                  target="_blank"
                  rel="noreferrer"
                  className="bj-btn-outline inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-transparent border border-white/60 text-white font-bold text-[11px] tracking-[0.12em] uppercase rounded-none"
                >
                  <span>WHATSAPP: 844.100.35.27</span>
                  <span className="bj-arr">→</span>
                </a>
              </div>
            </div>

            {/* Other Services Navigation */}
            <div className="bj-rev d2 bg-[#0c1626] border border-stark-dark-border p-7">
              <div className="bj-kick text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-5">
                Otros Servicios
              </div>
              <div className="space-y-2">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/servicios/${other.slug}`}
                    className="group flex items-center justify-between gap-3 p-4 bg-[#070e1a] hover:bg-[#1B578E]/30 border border-white/10 hover:border-[#F9B233]/60 text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white transition-colors"
                  >
                    <span>{other.title}</span>
                    <span className="text-[#F9B233] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
