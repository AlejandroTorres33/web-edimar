import { useState, useEffect, useRef } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ArrowUpRight, Search, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const normalize = (value: string) => value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
  const normalizedQuery = normalize(query.trim());
  const results = PRODUCTS.filter((product) => {
    if (!normalizedQuery) return false;
    return (
      normalize(product.name).includes(normalizedQuery) ||
      normalize(product.category).includes(normalizedQuery) ||
      product.stems.some((stem) => normalize(stem).includes(normalizedQuery))
    );
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="catalog-search-title"
      onCancel={() => onClose()}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="edimar-dialog fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-[1.75rem] border-0 bg-transparent p-0 text-body shadow-2xl outline-none dark:text-body-dark"
    >
      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
          className="overflow-hidden rounded-[1.75rem] border border-brand-light/50 bg-surface shadow-2xl dark:bg-surface-dark-alt"
        >
          <header className="border-b border-border bg-surface-alt/60 px-5 pb-5 pt-6 dark:border-border-dark dark:bg-surface-dark-muted/50 sm:px-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand">
                  Encuentra tu favorito
                </span>
                <h2 id="catalog-search-title" className="mt-1 font-serif text-3xl text-heading dark:text-heading-dark">
                  Buscar en la colección
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar búsqueda"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-brand-light hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-border-dark dark:bg-surface-dark-alt dark:text-muted-dark"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <search
              aria-label="Buscar arreglos florales"
              className="relative mt-5 flex min-h-14 items-center gap-3 rounded-2xl border border-brand-light/70 bg-surface px-4 shadow-sm focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25 dark:bg-surface-dark-alt"
            >
              <Search className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <label className="sr-only" htmlFor="catalog-search-input">Nombre, flor o follaje</label>
              <input
                id="catalog-search-input"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nombre del arreglo, flor o follaje..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-base text-heading shadow-none outline-none placeholder:text-caption/80 focus:outline-none focus-visible:outline-none dark:text-heading-dark dark:placeholder:text-caption-dark"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="min-h-10 rounded-full px-3 text-xs font-semibold text-brand transition-colors hover:bg-brand/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Limpiar
                </button>
              )}
            </search>
          </header>

          <div className="max-h-[min(58dvh,34rem)] overflow-y-auto px-5 py-5 sm:px-7">
            {!normalizedQuery ? (
              <div>
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-muted-dark">
                  <Sparkles className="h-4 w-4 text-brand-light" aria-hidden="true" />
                  Prueba con
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Rosas', 'Eucalipto', 'Flores silvestres', 'Peonías', 'Bouquet'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="min-h-10 rounded-full border border-border bg-surface px-4 text-xs font-medium text-muted transition-colors hover:border-brand-light hover:bg-brand/5 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-border-dark dark:bg-surface-dark-muted dark:text-muted-dark"
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <div className="mt-7 rounded-2xl border border-dashed border-brand-light/70 bg-brand-light/10 p-4 sm:p-5">
                  <p className="font-serif text-xl text-heading dark:text-heading-dark">¿Buscas algo especial?</p>
                  <p className="mt-1 text-sm leading-6 text-muted dark:text-muted-dark">
                    Cuéntanos la ocasión y te ayudamos a encontrar el arreglo ideal.
                  </p>
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="py-8 text-center">
                <p className="font-serif text-2xl text-heading dark:text-heading-dark">Aún no encontramos ese arreglo</p>
                <p className="mt-2 text-sm text-muted dark:text-muted-dark">
                  Prueba con otra flor o busca por nombre del arreglo.
                </p>
              </div>
            ) : (
              <>
                <p className="mb-3 text-xs text-caption dark:text-caption-dark" aria-live="polite">
                  {results.length} {results.length === 1 ? 'resultado' : 'resultados'} para “{query}”
                </p>
                <ul className="space-y-2">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        className="group flex min-h-[5.5rem] w-full items-center gap-4 rounded-2xl border border-transparent bg-surface-alt/55 p-3 text-left transition-colors hover:border-brand-light/70 hover:bg-brand-light/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-surface-dark-muted/70"
                        onClick={() => {
                          onSelectProduct(product);
                          onClose();
                        }}
                      >
                        <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-alt dark:bg-surface-dark">
                          <img
                            src={product.image}
                            alt=""
                            width="64"
                            height="64"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-serif text-lg text-heading dark:text-heading-dark">
                            {product.name}
                          </span>
                          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                            {product.category === 'bouquet' ? 'Bouquet' : 'Arreglo floral'}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand dark:text-muted-dark"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </motion.div>
      )}
    </dialog>
  );
};
