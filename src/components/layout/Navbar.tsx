import React, { useState } from 'react';
import { NAV_LINKS } from '../../data/constantes';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-[#e7f3ec]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex citems-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-secondary font-bold text-2xl">sports_handball</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-secondary">CAFYD</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center flex-1 justify-end gap-10">
          <nav className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 pl-8 border-l border-gray-200">
            <button className="text-sm font-bold text-secondary hover:text-primary transition-colors">
              Iniciar Sesión
            </button>
            <button className="px-6 py-2.5 bg-primary hover:bg-opacity-90 text-secondary font-bold text-sm rounded-lg shadow-lg shadow-primary/20 transition-all">
              Registrarse
            </button>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-secondary"
        >
          <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="text-lg font-bold text-gray-700">{link.label}</a>
            ))}
          </nav>
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
            <button className="w-full py-3 text-secondary font-bold">Iniciar Sesión</button>
            <button className="w-full py-3 bg-primary text-secondary font-bold rounded-xl">Registrarse</button>
          </div>
        </div>
      )}
    </header>
  );
};