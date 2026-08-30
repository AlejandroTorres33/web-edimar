import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { smoothScrollTo } from '../hooks/useReducedMotion';

interface NavbarProps {
  onOpenSearch: () => void;
}

const navLinks: { path: string; label: string }[] = [
  { path: '/', label: 'HOME' },
  { path: '/flowers', label: 'FLORES' },
  { path: '/services', label: 'SERVICIOS' },
  { path: '/about', label: 'NOSOTROS' },
  { path: '/contact', label: 'CONTACTO' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    smoothScrollTo(0);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-md border-b border-border dark:border-border-dark transition-colors duration-300">
      {/* Announcement Bar */}
      <div className="bg-body dark:bg-surface-dark-muted text-surface text-xs py-2 px-4 text-center tracking-widest font-sans font-medium flex justify-between items-center px-6">
        <span className="hidden sm:inline-block">EXPERTOS EN ARTE FLORAL</span>
        <span className="mx-auto sm:mx-0">EXPRESA LO QUE SIENTES A TRAVÉS DE LAS FLORES</span>
        <span className="hidden md:inline-block text-brand dark:text-brand-light font-semibold">ENVÍOS A TODA LA CIUDAD DE VILLAVICENCIO Y ALREDEDORES</span>
      </div>

      {/* Main Navigation Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          
          {/* Left Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8" aria-label="Navegación principal">
            {navLinks.slice(1, 3).map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors relative py-1 ${
                  location.pathname === link.path
                    ? 'text-heading dark:text-white font-semibold'
                    : 'text-nav dark:text-caption-dark hover:text-heading dark:hover:text-white'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-heading dark:text-body-dark hover:text-brand focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Center Brand Logo */}
          <button
            onClick={() => handleNavClick('/')}
            className="text-center cursor-pointer hover:opacity-90 transition-opacity bg-transparent border-none p-0"
            aria-label="Ir al inicio - Floristería Edimar"
          >
            <span className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-[0.25em] text-heading dark:text-heading-dark uppercase font-normal block">
              EDIMAR
            </span>
            <span className="font-serif tracking-[0.35em] text-xs sm:text-sm text-caption dark:text-caption-dark uppercase font-light -mt-1 block">
              EXPERTOS EN ARTE FLORAL
            </span>
          </button>

          {/* Right Navigation Links & Controls */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8" aria-label="Navegación secundaria">
              {navLinks.slice(3, 5).map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors relative py-1 ${
                    location.pathname === link.path
                      ? 'text-heading dark:text-white font-semibold'
                      : 'text-nav dark:text-caption-dark hover:text-heading dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand"
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-muted dark:text-muted-dark hover:text-brand dark:hover:text-brand-light transition-colors rounded-full"
              aria-label="Buscar en la colección"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Accessible Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface dark:bg-surface-dark-alt border-b border-border dark:border-border-dark overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className={`text-left text-sm tracking-[0.25em] font-sans py-2 border-b border-surface-alt dark:border-border-dark ${
                      location.pathname === link.path
                        ? 'text-brand font-semibold'
                        : 'text-muted dark:text-muted-dark'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
