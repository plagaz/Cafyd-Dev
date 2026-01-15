import React, { useState } from 'react';
import { NAV_LINKS } from '../../data/constantes';
import { NavLink } from '../../data/tiposdatos';

/**
 * Navbar reutilizable: cambia logo, enlaces y acciones sin tocar el componente.
 * Ejemplos rápidos:
 * - Básico (usa defaults): <Navbar />
 * - Marca custom: <Navbar title="Mi App" icon="exercise" />
 * - Enlaces custom: <Navbar links={[{ label: 'Inicio', href: '/' }]} />
 * - Acciones custom: <Navbar showAuthButtons={false} rightContent={<MiMenuUsuario />} />
 */
// Props que permiten personalizar el componente desde fuera
type NavbarProps = {
  title?: string; // texto de marca
  icon?: string; // icono de Material Symbols para el logo
  links?: NavLink[]; // enlaces de navegación
  showAuthButtons?: boolean; // mostrar/ocultar botones por defecto
  onLoginClick?: () => void; // callback para "Iniciar Sesión"
  onRegisterClick?: () => void; // callback para "Registrarse"
  rightContent?: React.ReactNode; // reemplaza la sección derecha en desktop
  mobileRightContent?: React.ReactNode; // reemplaza acciones en menú móvil
};

export const Navbar = ({
  title = 'CAFYD',
  icon = 'sports_handball',
  links = NAV_LINKS,
  showAuthButtons = true,
  onLoginClick,
  onRegisterClick,
  rightContent,
  mobileRightContent,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-[#e7f3ec]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Logo: personalizable por props title/icon */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-secondary font-bold text-2xl">{icon}</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-secondary">{title}</span>
        </div>

        {/* Desktop Navigation: usa los links que se pasen por props */}
        <div className="hidden lg:flex items-center flex-1 justify-end gap-10">
          <nav className="flex items-center gap-8">
            {links.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          {rightContent || (showAuthButtons && (
            <div className="flex items-center gap-4 pl-8 border-l border-gray-200">
              <button 
                onClick={onLoginClick}
                className="text-sm font-bold text-secondary hover:text-primary transition-colors"
              >
                Iniciar Sesión
              </button>
              <button 
                onClick={onRegisterClick}
                className="px-6 py-2.5 bg-primary hover:bg-opacity-90 text-secondary font-bold text-sm rounded-lg shadow-lg shadow-primary/20 transition-all"
              >
                Registrarse
              </button>
            </div>
          ))}
        </div>

        {/* Mobile Menu Trigger: controla el menú móvil con isOpen */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-secondary"
        >
          <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Content: muestra los mismos links y acciones en móvil */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="text-lg font-bold text-gray-700">{link.label}</a>
            ))}
          </nav>
          {mobileRightContent || (showAuthButtons && (
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
              <button onClick={onLoginClick} className="w-full py-3 text-secondary font-bold">Iniciar Sesión</button>
              <button onClick={onRegisterClick} className="w-full py-3 bg-primary text-secondary font-bold rounded-xl">Registrarse</button>
            </div>
          ))}
        </div>
      )}
    </header>
  );
};