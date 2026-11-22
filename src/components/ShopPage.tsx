import { Link } from 'react-router-dom';
import { ArrowDown, Flower2, Leaf, Sparkles } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE, PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ProductCatalog } from './ProductCatalog';

interface ShopPageProps {
  onQuickView: (product: Product) => void;
  initialCategory?: Product['category'] | 'all';
}

export const ShopPage: React.FC<ShopPageProps> = ({ onQuickView, initialCategory = 'all' }) => {
  return (
    <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
      <header className="relative isolate overflow-hidden bg-[#1D2923] text-white">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D2923] via-[#1D2923]/90 to-[#1D2923]/40" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <Link
              to="/"
              className="mb-8 inline-flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white"
            >
              <ArrowDown className="h-4 w-4 rotate-90" aria-hidden="true" />
              Floristería Edimar
            </Link>
            <p className="section-eyebrow mb-4 text-brand-light">
              Colección botánica · Villavicencio
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl">
              Un ramo puede decirlo todo.
            </h1>
            <p className="section-description mt-5 max-w-lg text-sm text-white/75 sm:text-base">
              Piezas florales hechas a mano para acompañar tus momentos importantes.
              Encuentra el estilo y nosotros nos encargamos del detalle.
            </p>
            <a
              href="#catalogo-floral"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-light px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#1D2923] transition-colors hover:bg-white"
            >
              Explorar arreglos
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <aside className="grid grid-cols-2 gap-3 sm:gap-4 lg:ml-auto lg:max-w-md">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
              <Flower2 className="mb-5 h-5 w-5 text-brand-light" aria-hidden="true" />
              <p className="font-serif text-3xl">{PRODUCTS.length}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/70 sm:text-xs">
                Diseños para descubrir
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
              <Leaf className="mb-5 h-5 w-5 text-brand-light" aria-hidden="true" />
              <p className="font-serif text-3xl">A mano</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/70 sm:text-xs">
                Cuidado en cada tallo
              </p>
            </div>
            <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#F7F2E9]/10 p-4 sm:p-5">
              <Sparkles className="h-5 w-5 shrink-0 text-brand-light" aria-hidden="true" />
              <p className="text-xs leading-5 text-white/80 sm:text-sm">
                Filtra por ocasión o por flores y encuentra una composición que se sienta tuya.
              </p>
            </div>
          </aside>
        </div>
      </header>

      <ProductCatalog
        onQuickView={onQuickView}
        initialCategory={initialCategory}
        pageSize={12}
        variant="collection"
      />
    </div>
  );
};
