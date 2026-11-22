import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface ProductCatalogProps {
  onQuickView: (product: Product) => void;
  initialCategory?: Product['category'] | 'all';
  pageSize?: number;
  variant?: 'home' | 'collection';
}

const CATEGORY_LABELS: Record<Product['category'], string> = {
  'fresh-blooms': 'Flores frescas',
  occasions: 'Ocasiones',
  monochromatic: 'Monocromáticos',
  greenery: 'Follajes',
  weddings: 'Bodas',
  casual: 'Casuales',
  bouquet: 'Bouquets',
};

const FILTER_CATEGORIES: Array<{ id: Product['category'] | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'fresh-blooms', label: CATEGORY_LABELS['fresh-blooms'] },
  { id: 'occasions', label: CATEGORY_LABELS.occasions },
  { id: 'monochromatic', label: CATEGORY_LABELS.monochromatic },
  { id: 'greenery', label: CATEGORY_LABELS.greenery },
  { id: 'weddings', label: CATEGORY_LABELS.weddings },
  { id: 'casual', label: CATEGORY_LABELS.casual },
  { id: 'bouquet', label: CATEGORY_LABELS.bouquet },
];

function normalizeText(value: string) {
  return value
    .toLocaleLowerCase('es-CO')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getPageNumbers(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const visiblePages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const numbers = [...visiblePages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);
  const pages: Array<number | string> = [];

  numbers.forEach((page, index) => {
    if (index > 0 && page - numbers[index - 1] > 1) {
      pages.push(`ellipsis-${page}`);
    }
    pages.push(page);
  });

  return pages;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onQuickView,
  initialCategory = 'all',
  pageSize = 12,
  variant = 'collection',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Product['category'] | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const searchId = useId();
  const gridId = useId();
  const gridRef = useRef<HTMLUListElement>(null);

  const availableCategories = useMemo(
    () => FILTER_CATEGORIES.filter((category) => (
      category.id === 'all' || PRODUCTS.some((product) => product.category === category.id)
    )),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = normalizeText(searchQuery.trim());

    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = !query || normalizeText(
        `${product.name} ${product.stems.join(' ')}`
      ).includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const page = Math.min(currentPage, Math.max(totalPages, 1));
  const firstProduct = (page - 1) * pageSize;
  const visibleProducts = filteredProducts.slice(firstProduct, firstProduct + pageSize);
  const pageNumbers = getPageNumbers(page, totalPages);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, pageSize]);

  const changePage = (nextPage: number) => {
    setCurrentPage(nextPage);
    requestAnimationFrame(() => {
      const gridTop = gridRef.current?.getBoundingClientRect().top ?? 0;
      const offset = window.scrollY + gridTop - 112;
      window.scrollTo({
        top: Math.max(offset, 0),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    });
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo floral - Floristería Edimar',
    numberOfItems: visibleProducts.length,
    itemListElement: visibleProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: firstProduct + index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        image: product.image,
        description: `Arreglo floral con ${product.stems.join(', ')}`,
        brand: { '@type': 'Brand', name: 'Floristería Edimar' },
      },
    })),
  };

  return (
    <section
      id="catalogo-floral"
      aria-labelledby="catalog-heading"
      className={`bg-surface dark:bg-surface-dark transition-colors duration-300 ${
        variant === 'home' ? 'py-16 sm:py-20 lg:py-28' : 'py-12 sm:py-16'
      }`}
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-5 border-b border-border pb-7 dark:border-border-dark sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
              {variant === 'home' ? 'Hechos a mano en Villavicencio' : 'Encuentra tu favorito'}
            </p>
            <h2
              id="catalog-heading"
              className="font-serif text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl lg:text-5xl"
            >
              {variant === 'home' ? 'Flores para decirlo todo' : 'Nuestra colección floral'}
            </h2>
            <p className="section-description mt-3 max-w-xl text-sm text-subtle dark:text-subtle-dark">
              {variant === 'home'
                ? 'Descubre arreglos creados con flores frescas para celebrar, agradecer o sorprender.'
                : 'Explora arreglos artesanales, filtra por estilo y encuentra el detalle ideal.'}
            </p>
          </div>

          {variant === 'home' && (
            <Link
              to="/flowers"
              className="inline-flex min-h-11 w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heading transition-colors hover:text-brand dark:text-heading-dark dark:hover:text-brand-light"
            >
              Ver catálogo completo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </header>

        <search className="mb-7 block" aria-label="Buscar y filtrar arreglos florales">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filtrar por categoría">
              {availableCategories.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setCurrentPage(1);
                    }}
                    className={`min-h-11 rounded-full border px-4 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-heading bg-heading text-white dark:border-heading-dark dark:bg-heading-dark dark:text-heading'
                        : 'border-border bg-transparent text-subtle hover:border-brand hover:text-brand dark:border-border-dark dark:text-subtle-dark dark:hover:border-brand-light dark:hover:text-brand-light'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <label htmlFor={searchId} className="sr-only">
                Buscar por nombre o flores
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-caption dark:text-caption-dark"
                aria-hidden="true"
              />
              <input
                id={searchId}
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Busca un arreglo o una flor"
                className="min-h-12 w-full rounded-full border border-border bg-white py-3 pl-11 pr-4 text-sm text-heading placeholder:text-caption focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:border-border-dark dark:bg-surface-dark-alt dark:text-body-dark dark:placeholder:text-caption-dark"
              />
            </div>
          </div>
        </search>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <p
            className="text-xs text-subtle dark:text-subtle-dark"
            aria-live="polite"
            aria-atomic="true"
          >
            {filteredProducts.length === 0
              ? 'No encontramos arreglos con esos filtros.'
              : `Mostrando ${firstProduct + 1}–${Math.min(firstProduct + pageSize, filteredProducts.length)} de ${filteredProducts.length} arreglos`}
          </p>
          {filteredProducts.length > 0 && (
            <p className="text-[11px] uppercase tracking-[0.15em] text-caption dark:text-caption-dark">
              Página {page} de {totalPages}
            </p>
          )}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center dark:border-border-dark">
            <p className="font-serif text-2xl text-heading dark:text-heading-dark">
              Prueba con otra búsqueda
            </p>
            <p className="mt-2 text-sm text-subtle dark:text-subtle-dark">
              Puedes cambiar la categoría o buscar por el nombre de una flor.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="mt-5 min-h-11 rounded-full bg-heading px-5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand dark:bg-heading-dark dark:text-heading dark:hover:bg-brand dark:hover:text-white"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <>
            <div className="@container">
              <ul
                id={gridId}
                ref={gridRef}
                className="grid grid-cols-2 gap-x-3 gap-y-7 @lg:grid-cols-3 @2xl:grid-cols-4 sm:gap-x-5 sm:gap-y-10"
              >
                {visibleProducts.map((product) => (
                  <li key={product.id} className="min-w-0">
                    <article className="group/card h-full">
                      <div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-xl bg-surface-alt dark:bg-surface-dark-muted sm:mb-4 sm:rounded-2xl">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.04]"
                        />
                        {product.tag && (
                          <span className="absolute left-2 top-2 rounded-full bg-surface/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-heading sm:left-3 sm:top-3 sm:text-[10px]">
                            {product.tag}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          aria-label={`Ver detalles de ${product.name}`}
                          className="absolute bottom-2 right-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3 text-xs font-semibold text-heading shadow-md transition-colors hover:bg-heading hover:text-white focus-visible:outline-offset-4 sm:bottom-3 sm:right-3 sm:px-4"
                        >
                          <span className="hidden sm:inline">Ver detalles</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-brand dark:text-brand-light sm:text-[11px]">
                        {CATEGORY_LABELS[product.category]}
                      </p>
                      <h3 className="font-serif text-base font-medium leading-snug text-heading dark:text-heading-dark sm:text-xl">
                        {product.name}
                      </h3>
                    </article>
                  </li>
                ))}
              </ul>
            </div>

            {totalPages > 1 && (
              <nav
                className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-7 dark:border-border-dark"
                aria-label="Paginación del catálogo"
              >
                <button
                  type="button"
                  onClick={() => changePage(page - 1)}
                  disabled={page === 1}
                  aria-label="Ir a la página anterior"
                  aria-controls={gridId}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-semibold text-heading transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 dark:border-border-dark dark:text-heading-dark dark:hover:border-brand-light dark:hover:text-brand-light"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>

                <div className="hidden items-center gap-1 sm:flex">
                  {pageNumbers.map((pageNumber) => (
                    typeof pageNumber === 'number' ? (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => changePage(pageNumber)}
                        aria-label={`Ir a la página ${pageNumber}`}
                        aria-current={pageNumber === page ? 'page' : undefined}
                        aria-controls={gridId}
                        className={`min-h-11 min-w-11 rounded-full text-xs font-semibold transition-colors ${
                          pageNumber === page
                            ? 'bg-brand text-white'
                            : 'text-subtle hover:bg-surface-alt hover:text-heading dark:text-subtle-dark dark:hover:bg-surface-dark-muted dark:hover:text-heading-dark'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ) : (
                      <span
                        key={pageNumber}
                        className="flex min-h-11 min-w-8 items-center justify-center text-xs text-caption dark:text-caption-dark"
                        aria-hidden="true"
                      >
                        …
                      </span>
                    )
                  ))}
                </div>

                <span className="px-2 text-xs text-subtle dark:text-subtle-dark sm:hidden">
                  {page} / {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => changePage(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Ir a la página siguiente"
                  aria-controls={gridId}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-semibold text-heading transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 dark:border-border-dark dark:text-heading-dark dark:hover:border-brand-light dark:hover:text-brand-light"
                >
                  <span className="hidden sm:inline">Siguiente</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
};
