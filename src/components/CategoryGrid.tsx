import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE, HERO_BOUQUET_IMAGE, OCCASIONS_IMAGE } from '../data/products';

const categories = [
  {
    id: 'flowers',
    eyebrow: 'Ramos y bouquets',
    title: 'Un detalle para hoy',
    description: 'Explora arreglos hechos a mano para sorprender en cualquier ocasión.',
    image: HERO_BOUQUET_IMAGE,
    alt: 'Ramo floral artesanal de Floristería Edimar',
    path: '/flowers',
    action: 'Ver catálogo',
  },
  {
    id: 'weddings',
    eyebrow: 'Bodas',
    title: 'Celebra en flor',
    description: 'Flores para ceremonia, mesa y cada instante de un día irrepetible.',
    image: OCCASIONS_IMAGE,
    alt: 'Arreglo floral para una celebración',
    path: '/services/weddings',
    action: 'Diseñar mi boda',
  },
  {
    id: 'events',
    eyebrow: 'Eventos',
    title: 'Espacios con intención',
    description: 'Diseño floral para encuentros corporativos y celebraciones privadas.',
    image: BOTANICAL_BANNER_IMAGE,
    alt: 'Composición botánica para decoración de eventos',
    path: '/services/events',
    action: 'Ver servicios',
  },
];

export const CategoryGrid: React.FC = () => (
  <section
    id="ocasiones"
    className="bg-surface px-4 py-14 transition-colors duration-300 dark:bg-surface-dark sm:px-6 sm:py-20 lg:px-8"
    aria-labelledby="categories-heading"
  >
    <div className="mx-auto max-w-7xl">
      <header className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-eyebrow mb-2 text-brand dark:text-brand-light">
            Encuentra tu ocasión
          </p>
          <h2
            id="categories-heading"
            className="font-serif text-balance text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl"
          >
            ¿Qué quieres celebrar?
          </h2>
        </div>
        <p className="section-description max-w-sm text-sm text-subtle dark:text-subtle-dark">
          Desde un ramo espontáneo hasta el diseño floral de un gran encuentro.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {categories.map((category, index) => (
          <Link
            key={category.id}
            to={category.path}
            className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[1.5rem] bg-[#25352B] p-5 text-white focus-visible:outline-offset-4 sm:min-h-[25rem] sm:p-7 ${
              index === 1 ? 'md:mt-8' : ''
            }`}
          >
            <img
              src={category.image}
              alt={category.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101812]/90 via-[#101812]/25 to-transparent"
              aria-hidden="true"
            />
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F1B3A7]">
                  {category.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">
                  {category.title}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-5 text-white/80 sm:text-sm">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  {category.action}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </span>
              </div>
              <span className="hidden font-serif text-4xl text-white/70 sm:block">0{index + 1}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
