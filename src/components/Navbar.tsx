import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { smoothScrollTo } from '../hooks/useReducedMotion';

interface NavbarProps {
  onOpenSearch: () => void;
}

const navLinks: { path: string; label: string }[] = [
  { path: '/', label: 'INICIO' },
  { path: '/flowers', label: 'FLORES' },
  { path: '/services', label: 'SERVICIOS' },
  { path: '/about', label: 'NOSOTROS' },
  { path: '/contact', label: 'CONTACTO' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
    smoothScrollTo(0);
  };

  const isActivePage = (path: string) => (
    location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`))
  );

  return (
    <header className="sticky top-0 z-40 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-md border-b border-border dark:border-border-dark transition-colors duration-300">
      <div className="bg-body px-4 py-2 text-center font-sans text-[0.6875rem] font-medium tracking-[0.06em] text-surface dark:bg-surface-dark-muted sm:px-6">
        <p className="sm:hidden">Diseños florales hechos a mano · Villavicencio</p>
        <p className="hidden sm:block">
          Diseños florales hechos a mano
          <span className="mx-2 text-brand-light" aria-hidden="true">·</span>
          Envíos en Villavicencio y alrededores
        </p>
      </div>

      {/* Main Navigation Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          
          {/* Left Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8" aria-label="Navegación principal">
            {navLinks.slice(1, 3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleNavClick}
                aria-current={isActivePage(link.path) ? 'page' : undefined}
                className={`text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors relative py-1 ${
                  isActivePage(link.path)
                    ? 'text-heading dark:text-white font-semibold'
                    : 'text-nav dark:text-caption-dark hover:text-heading dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActivePage(link.path) && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-controls="mobile-site-navigation"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-heading transition-colors hover:text-brand focus:outline-none dark:text-body-dark"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen
                ? <X className="h-6 w-6" aria-hidden="true" />
                : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>

          {/* Center Brand Logo */}
          <Link
            to="/"
            onClick={handleNavClick}
            className="inline-flex items-center gap-2 text-left transition-opacity hover:opacity-90"
            aria-label="Ir al inicio - Floristería Edimar"
          >
            <img
              src="/logo.png"
              alt=""
              width="64"
              height="64"
              fetchPriority="high"
              className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            />
            <span className="block">
              <span className="block font-serif text-xl font-semibold tracking-[0.12em] text-heading dark:text-heading-dark sm:text-2xl">
                EDIMAR
              </span>
              <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.13em] text-muted dark:text-muted-dark sm:block">
                Expertos en arte floral
              </span>
            </span>
          </Link>

          {/* Right Navigation Links & Controls */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8" aria-label="Navegación secundaria">
              {navLinks.slice(3, 5).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleNavClick}
                  aria-current={isActivePage(link.path) ? 'page' : undefined}
                  className={`text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors relative py-1 ${
                    isActivePage(link.path)
                      ? 'text-heading dark:text-white font-semibold'
                      : 'text-nav dark:text-caption-dark hover:text-heading dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActivePage(link.path) && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand"
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-brand dark:text-muted-dark dark:hover:text-brand-light"
              aria-label="Buscar en la colección"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Accessible Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-site-navigation"
            aria-label="Navegación móvil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface dark:bg-surface-dark-alt border-b border-border dark:border-border-dark overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={handleNavClick}
                    aria-current={isActivePage(link.path) ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center text-left text-sm tracking-[0.25em] font-sans py-2 border-b border-surface-alt dark:border-border-dark ${
                      isActivePage(link.path)
                        ? 'text-brand font-semibold'
                        : 'text-muted dark:text-muted-dark'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
