import React from 'react';

export default function Ticker() {
  const items = [
    'TORNOS Y FRESADORAS CNC DE ÚLTIMA GENERACIÓN',
    'FABRICACIÓN DE PIEZAS A MEDIDA',
    'ACEROS INOXIDABLES Y GRADO HERRAMIENTA',
    'EQUIPOS PARA COCINAS INDUSTRIALES',
    'ALUMINIO, COBRE Y PLÁSTICOS DE INGENIERÍA',
    'SUMINISTROS INDUSTRIALES INTEGRALES',
    'SERVICIO MECÁNICO AUTOMOTRIZ ESPECIALIZADO',
    'SALTILLO, COAHUILA',
  ];

  return (
    <div className="relative w-full overflow-hidden bg-[#1B578E] border-y border-stark-gold/30 py-3 select-none">
      <div className="flex w-[200%] animate-marquee">
        <div className="flex items-center gap-8 whitespace-nowrap shrink-0">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-white">
                {item}
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-stark-gold shadow-[0_0_8px_#F9B233]"></span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-8 whitespace-nowrap shrink-0">
          {items.map((item, i) => (
            <div key={`dup-${i}`} className="flex items-center gap-8">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-white">
                {item}
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-stark-gold shadow-[0_0_8px_#F9B233]"></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
