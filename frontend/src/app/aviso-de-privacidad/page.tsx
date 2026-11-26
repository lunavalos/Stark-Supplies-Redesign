import React from 'react';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Aviso de Privacidad | Stark Supplies',
  description: 'Aviso de Privacidad de Stark Supplies S.A. de C.V. de conformidad con la Ley Federal de Protección de Datos Personales.',
};

const sections = [
  {
    title: '1. Datos personales recopilados',
    body: 'La Empresa recaba y trata los siguientes datos personales de sus clientes y prospectos: nombre completo, correo electrónico corporativo o personal, número telefónico, nombre de la empresa, dirección fiscal o de entrega, y especificaciones técnicas de los proyectos requeridos.',
  },
  {
    title: '3. Confidencialidad y seguridad de los datos',
    body: 'La Empresa trata los datos personales de sus clientes de forma estrictamente confidencial y ha implementado las medidas de seguridad administrativas, técnicas y físicas necesarias para proteger dichos datos contra el acceso no autorizado, la divulgación, alteración o destrucción.',
  },
  {
    title: '4. Transferencia de datos',
    body: 'La Empresa no transfiere los datos personales de sus clientes a terceros, salvo que sea necesario para cumplir con requerimientos legales o con empresas de paquetería y logística para el despacho de mercancía, siempre y cuando dichos terceros se comprometan a respetar este Aviso de Privacidad.',
  },
];

export default function AvisoPrivacidadPage() {
  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-24">
      <PageHero
        title={
          <>
            Aviso de <span className="text-[#F9B233]">Privacidad</span>
          </>
        }
        subtitle="Protección de datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares."
        imageAlt="Aviso de Privacidad Stark Supplies"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        <div className="bj-rev bg-[#0c1626] border border-stark-dark-border border-l-4 border-l-[#F9B233] p-8 sm:p-12">
          <div className="space-y-8 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
            <p>
              De conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su reglamento, <strong className="text-white">STARK SUPPLIES</strong> (en adelante «la Empresa»), con domicilio en Las Almenas #323 colonia Triana, CP 25117, Saltillo, Coahuila, declara ser una empresa legalmente constituida de conformidad con las leyes mexicanas y ser responsable del tratamiento de sus datos personales, haciendo de su conocimiento lo siguiente:
            </p>

            <div>
              <h2 className="text-base sm:text-lg font-black text-[#F9B233] uppercase tracking-wider mb-2">
                {sections[0].title}
              </h2>
              <p>{sections[0].body}</p>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-black text-[#F9B233] uppercase tracking-wider mb-2">
                2. Finalidades del tratamiento de datos
              </h2>
              <p>Los datos personales recopilados son utilizados exclusivamente para:</p>
              <ul className="mt-3 space-y-2.5 text-slate-300">
                {[
                  'Elaboración y envío de cotizaciones comerciales y técnicas.',
                  'Atención y seguimiento de pedidos de maquinado CNC y suministros.',
                  'Emisión de comprobantes fiscales digitales y documentación de entrega.',
                  'Comunicación sobre el estatus de fabricación y entrega de piezas.',
                  'Envío voluntario de actualizaciones sobre nuevos equipos y catálogo industrial.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#F9B233] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-black text-[#F9B233] uppercase tracking-wider mb-2">
                {sections[1].title}
              </h2>
              <p>{sections[1].body}</p>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-black text-[#F9B233] uppercase tracking-wider mb-2">
                {sections[2].title}
              </h2>
              <p>{sections[2].body}</p>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-black text-[#F9B233] uppercase tracking-wider mb-2">
                5. Derechos ARCO
              </h2>
              <p>
                Los titulares tienen derecho de Acceder, Rectificar, Cancelar u Oponerse al tratamiento de sus datos personales (derechos ARCO), así como de revocar el consentimiento otorgado. Para ejercer estos derechos, puede enviar una solicitud por escrito a:
              </p>
              <div className="mt-4 p-5 bg-[#1B578E] text-white text-xs sm:text-sm font-bold leading-relaxed">
                Correo: contacto@starksupplies.mx <br />
                Teléfono: 844.100.35.27 <br />
                Domicilio: Ave. Central #1850 Col. Vista Hermosa, C.P. 25010, Saltillo, Coahuila.
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-slate-400 uppercase tracking-wider">
              Última actualización: {new Date().getFullYear()} • ATENTAMENTE: STARK SUPPLIES S.A. DE C.V.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
