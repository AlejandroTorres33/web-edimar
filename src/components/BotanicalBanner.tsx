import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';

export const BotanicalBanner: React.FC = () => (
  <section className="bg-[#EEEAE1] px-4 py-12 dark:bg-[#1A201B] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] bg-[#1D2923] text-white lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative min-h-64 bg-[#2D3C32] sm:min-h-80 lg:min-h-[25rem]">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Arreglo floral de estilo botánico para una ocasión especial"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <span className="absolute bottom-4 left-4 rounded-full border border-white/50 bg-black/20 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm sm:bottom-6 sm:left-6">
          Floristería Edimar · Meta
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
        <p className="section-eyebrow inline-flex items-center gap-2 text-brand-light">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Diseños para compartir
        </p>
        <h2 className="mt-4 max-w-lg font-serif text-balance text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl">
          Flores que transforman un espacio en un recuerdo.
        </h2>
        <p className="section-description mt-4 max-w-lg text-sm text-white/75">
          Creamos propuestas florales para bodas, eventos y celebraciones que merecen un ambiente especial.
        </p>
        <Link
          to="/services"
          className="mt-7 inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-brand-light px-6 text-xs font-bold uppercase tracking-[0.15em] text-[#1D2923] transition-colors hover:bg-white focus-visible:outline-offset-4"
        >
          Conocer servicios
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);
