import { useNavigate } from 'react-router-dom';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';
import { smoothScrollTo } from '../hooks/useReducedMotion';

export const BotanicalBanner: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full py-20 sm:py-28 md:py-36 overflow-hidden my-8 sm:my-12">
      {/* Background Image */}
      <img
        src={BOTANICAL_BANNER_IMAGE}
        alt="Banner de arreglos florales minimalistas botánicos"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Soft overlay gradient */}
      <div className="absolute inset-0 bg-black/35 dark:bg-black/55 backdrop-brightness-[0.85] transition-colors" />

      {/* Center Text Container */}
      <div className="relative max-w-4xl mx-auto px-4 text-center text-white space-y-6">
        <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.25em] font-light uppercase leading-tight">
          DISEÑOS ELEGANTES <br className="hidden sm:inline" /> QUE TRANSMITEN EMOCIONES
        </h2>

        <p className="font-sans text-xs sm:text-sm tracking-[0.2em] font-light max-w-xl mx-auto text-white/90 uppercase">
          Flores para el hogar, bodas, detalles, condolencias y más.
        </p>

        <div className="pt-4">
          <button
            onClick={() => {
              navigate('/flowers');
              smoothScrollTo(0);
            }}
            className="inline-block bg-white hover:bg-surface text-heading text-xs tracking-[0.3em] font-sans font-semibold uppercase px-8 py-3.5 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            EXPLORAR
          </button>
        </div>
      </div>
    </section>
  );
};
