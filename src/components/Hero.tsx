import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_BOUQUET_IMAGE } from '../data/products';

export const Hero: React.FC = () => (
  <section className="relative overflow-hidden bg-[#F6F2EA] dark:bg-[#181D19]">
    <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-[#E9D9CF]/60 blur-3xl dark:bg-brand/10" aria-hidden="true" />
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8 lg:py-16">
      <div className="relative z-10 max-w-2xl">
        <p className="section-eyebrow mb-5 inline-flex items-center gap-2 text-brand dark:text-brand-light">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Arte floral hecha en Villavicencio
        </p>

        <h1 className="font-serif text-balance text-[clamp(3rem,8vw,6.5rem)] font-normal leading-[0.9] tracking-[-0.045em] text-[#202923] dark:text-[#F4F1EA]">
          Flores que dicen
          <span className="mt-1 block italic text-brand dark:text-brand-light">lo que sientes.</span>
        </h1>

        <p className="section-description mt-6 max-w-lg text-sm text-[#5D625C] dark:text-[#C7C9C1] sm:text-base">
          Arreglos creados a mano para celebrar, agradecer y estar cerca en los momentos que importan.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#catalogo-floral"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#25352B] px-6 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand focus-visible:outline-offset-4 dark:bg-brand-light dark:text-[#202923] dark:hover:bg-white"
          >
            Explorar catálogo
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            to="/services"
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#344139] transition-colors hover:text-brand dark:text-[#E2E2D9] dark:hover:text-brand-light"
          >
            Bodas y eventos
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D9D5CB] pt-5 text-xs text-[#5D625C] dark:border-white/15 dark:text-[#C7C9C1]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Envíos locales el mismo día
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Cada arreglo, hecho a mano
          </span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[38rem] lg:ml-auto">
        <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-brand/25 sm:-inset-5" aria-hidden="true" />
        <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.5rem] bg-[#E8E2D8] dark:bg-surface-dark-muted sm:rounded-[2rem]">
          <img
            src={HERO_BOUQUET_IMAGE}
            alt="Ramo artesanal de flores en tonos rosados"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101812]/45 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white sm:bottom-6 sm:left-6 sm:right-6">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-[10px]">
                Diseñado para emocionar
              </p>
              <p className="mt-1 font-serif text-2xl sm:text-3xl">Un detalle único.</p>
            </div>
            <span className="rounded-full border border-white/40 px-3 py-2 text-[9px] uppercase tracking-[0.16em] sm:text-[10px]">
              Edimar · Meta
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
