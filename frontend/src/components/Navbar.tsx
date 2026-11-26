'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  Cpu,
  Utensils,
  Wrench,
  ShieldAlert,
  ArrowUpRight,
  Phone
} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Nosotros', href: '/nosotros' },
    {
      name: 'Servicios',
      href: '/servicios',
      hasDropdown: true,
      children: [
        { name: 'Maquinado en CNC', href: '/servicios/maquinado-en-cnc', icon: Cpu, desc: 'Tornos y fresas de última generación' },
        { name: 'Cocinas Industriales', href: '/servicios/cocinas-industriales', icon: Utensils, desc: 'Acero inoxidable grado alimenticio' },
        { name: 'Materiales Industriales', href: '/servicios/venta-de-equipos-y-materiales-industriales', icon: Wrench, desc: 'Suministros y consumibles de planta' },
        { name: 'Comercio, EPP y Automotriz', href: '/servicios/venta-de-equipos-para-el-comercio-e-industria', icon: ShieldAlert, desc: 'Seguridad y taller especializado' },
      ],
    },
    { name: 'Blog', href: '/blog' },
    { name: 'Contacto', href: '/contacto' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 bg-[#070c14]/95 backdrop-blur-md border-b border-stark-dark-border ${
          isScrolled ? 'shadow-2xl py-0' : 'shadow-none py-0'
        }`}
      >
        <div data-header-intro className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Left: Brand Logo using stark-supplies-slw-blanco (enlarged) */}
            <Link href="/" className="flex items-center group py-0">
              <div className="relative w-56 sm:w-68 md:w-72 h-10 sm:h-11 md:h-12">
                <Image
                  src="/images/stark-supplies-slw-blanco.webp"
                  alt="Stark Supplies"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            {/* Right: Nav Links with solid yellow line + Crisp Rectangular Button */}
            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-7">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.hasDropdown && pathname.startsWith('/servicios'));
                  return (
                    <div
                      key={link.name}
                      className="relative group py-2"
                      onMouseEnter={() => link.hasDropdown && setServicesDropdown(true)}
                      onMouseLeave={() => link.hasDropdown && setServicesDropdown(false)}
                    >
                      <Link
                        href={link.href}
                        className={`text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                          isActive ? 'text-[#F9B233]' : 'text-slate-200 hover:text-[#F9B233]'
                        }`}
                      >
                        <span>{link.name}</span>
                        {link.hasDropdown && (
                          <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
                        )}
                      </Link>

                      {/* Solid Yellow Underline (No gradient fade) */}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[2.5px] transition-all duration-200 bg-[#F9B233] ${
                          isActive
                            ? 'opacity-100 scale-x-100'
                            : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                        }`}
                      />

                      {/* Services Dropdown */}
                      {link.hasDropdown && (
                        <div
                          className={`absolute top-full left-0 w-80 pt-2 transition-all duration-200 ${
                            servicesDropdown ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'
                          }`}
                        >
                          <div className="bg-[#0c1626] border border-stark-dark-border rounded-none p-2.5 shadow-2xl backdrop-blur-xl">
                            {link.children?.map((sub) => {
                              const Icon = sub.icon;
                              return (
                                <Link
                                  key={sub.name}
                                  href={sub.href}
                                  className="flex items-start gap-3 p-2.5 rounded-none hover:bg-stark-blue/20 hover:border hover:border-stark-blue/40 transition-colors group/item"
                                >
                                  <div className="p-2 bg-black/40 border border-white/10 text-[#F9B233] group-hover/item:scale-110 transition-transform shrink-0">
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <div className="text-xs font-bold text-white group-hover/item:text-[#F9B233] transition-colors">
                                      {sub.name}
                                    </div>
                                    <div className="text-[10px] text-slate-400">
                                      {sub.desc}
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Direct phone link */}
              <a
                href="tel:8441003527"
                className="hidden xl:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-[#F9B233] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F9B233]" />
                <span>844.100.35.27</span>
              </a>

              {/* Sharp Rectangular Button (Reference 4 style) */}
              <Link
                href="/contacto"
                className="px-6 py-2.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-[0.16em] transition-all duration-200 active:scale-95 border border-[#F9B233] rounded-none inline-block shadow-sm"
              >
                COTIZAR
              </Link>
            </div>

            {/* Mobile Actions: Cotizar + Hamburger */}
            <div className="flex lg:hidden items-center gap-3">
              <Link
                href="/contacto"
                className="px-3.5 py-1.5 bg-[#F9B233] text-slate-950 text-[11px] font-black uppercase tracking-wider rounded-none"
              >
                COTIZAR
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-white hover:bg-white/10 transition-colors"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#F9B233]" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-14 sm:top-16 z-40 bg-[#070c14]/98 backdrop-blur-2xl text-white p-6 flex flex-col justify-between overflow-y-auto border-t border-stark-dark-border">
          <div className="space-y-6 pt-4">
            <div className="text-[10px] font-mono tracking-[0.25em] text-[#F9B233] uppercase">
              NAVEGACIÓN PRINCIPAL
            </div>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-white/10 pb-3">
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl font-black uppercase tracking-tight text-white hover:text-[#F9B233] flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F9B233]" />
                  </Link>

                  {link.hasDropdown && (
                    <div className="mt-3 pl-3 space-y-2">
                      {link.children?.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-xs font-semibold text-slate-400 hover:text-white py-1"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 text-xs text-slate-400 space-y-2">
            <div>
              <span className="font-bold text-white">Stark Supplies S.A. de C.V.</span>
              <p>Saltillo, Coahuila • Tel: 844.100.35.27</p>
            </div>
            <a
              href="mailto:contacto@starksupplies.mx"
              className="text-[#F9B233] font-medium block"
            >
              contacto@starksupplies.mx
            </a>
          </div>
        </div>
      )}
    </>
  );
}
