import { useNavigate } from 'react-router-dom';
import { HERO_BOUQUET_IMAGE } from '../data/products';
import { smoothScrollTo } from '../hooks/useReducedMotion';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] lg:min-h-[620px]">
          
          {/* Left Hero Image */}
          <div className="relative h-[360px] sm:h-[450px] lg:h-auto overflow-hidden group">
            <img
              src={HERO_BOUQUET_IMAGE}
              alt="Hand-tied blush ranunculus and rose botanical bouquet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40 lg:hidden" />
          </div>

          {/* Right Hero Content (Text & Call to Action) */}
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-20 bg-surface dark:bg-hero-dark border-l-0 lg:border-l border-border dark:border-border-dark transition-colors duration-300">
            <div className="max-w-xl space-y-6">
              <span className="inline-block text-xs uppercase tracking-[0.3em] font-sans font-semibold text-brand dark:text-brand-light">
                ARREGLOS FLORALES HECHOS CON AMOR
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-heading dark:text-heading-dark font-normal leading-[1.15] tracking-tight">
                Flores para esos momentos importantes
              </h2>

              <p className="font-sans text-sm sm:text-base text-subtle dark:text-subtle-dark leading-relaxed font-normal pt-1">
                Conoce nuestras creaciones florales diseñadas para celebrar cada ocasión especial.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => {
                    navigate('/flowers');
                    smoothScrollTo(0);
                  }}
                  className="inline-block bg-brand hover:bg-brand-hover dark:bg-brand dark:hover:bg-brand-light-hover text-white text-xs tracking-[0.25em] font-sans font-semibold uppercase px-8 py-4 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:ring-2 focus:ring-offset-2 focus:ring-brand"
                >
                  CONOCE NUESTRO CATÁLOGO
                </button>
              </div>

              {/* Minimal feature badges */}
              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-border dark:border-border-dark text-xs text-feature dark:text-feature-dark">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
                  <span>Envíos locales el mismo día</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
                  <span>Calidad y cuidado en cada detalle</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
