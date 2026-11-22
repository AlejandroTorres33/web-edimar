import { useEffect, useRef } from 'react';
import { Product } from '../types';
import { ArrowUpRight, Flower2, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({ product, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  const quoteUrl = product
    ? `https://wa.me/573115113891?text=${encodeURIComponent(`Hola, estoy interesado en el arreglo "${product.name}". ¿Me pueden compartir más información?`)}`
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-quick-view-title"
      onCancel={() => onClose()}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      onClose={() => {
        if (product) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="edimar-dialog fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto rounded-[1.75rem] border-0 bg-transparent p-0 text-body shadow-2xl outline-none dark:text-body-dark"
    >
      {product && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeOut' }}
          className="relative grid overflow-hidden rounded-[1.75rem] border border-brand-light/50 bg-surface shadow-2xl dark:bg-surface-dark-alt md:grid-cols-[1.05fr_.95fr]"
        >
          <div className="group relative aspect-[4/3] max-h-[38vh] overflow-hidden bg-surface-alt dark:bg-surface-dark-muted md:aspect-auto md:max-h-none md:min-h-[36rem]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              width="900"
              height="1200"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172019]/75 to-transparent px-6 pb-6 pt-16 text-white sm:px-8">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-light">
                <Flower2 className="h-4 w-4" aria-hidden="true" />
                Diseño artesanal Edimar
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Cerrar vista rápida"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-surface/90 text-heading shadow-lg backdrop-blur transition-colors hover:bg-white hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-surface-dark/90 dark:text-heading-dark dark:hover:bg-surface-dark"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-8 p-6 sm:p-9 md:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand">
                  Colección floral
                </span>
                {product.tag && (
                  <span className="rounded-full border border-brand-light/70 bg-brand-light/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-heading dark:text-heading-dark">
                    {product.tag}
                  </span>
                )}
              </div>
              <h2
                id="product-quick-view-title"
                className="mt-3 font-serif text-3xl leading-tight text-heading dark:text-heading-dark sm:text-4xl"
              >
                {product.name}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted dark:text-muted-dark">
                Un arreglo floral preparado a mano para acompañar tus momentos especiales.
                Consulta disponibilidad y detalles con nuestro equipo.
              </p>

              <div className="mt-8 border-t border-border pt-6 dark:border-border-dark">
                <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-heading dark:text-heading-dark">
                  <Sparkles className="h-4 w-4 text-brand-light" aria-hidden="true" />
                  Flores y follajes
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-muted dark:text-muted-dark sm:grid-cols-2">
                  {product.stems.map((stem) => (
                    <li key={stem} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-leaf" aria-hidden="true" />
                      <span>{stem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <a
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/15 transition-colors hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span>Consultar por WhatsApp</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-[11px] leading-5 text-caption dark:text-caption-dark">
                Te ayudamos a personalizarlo según la ocasión.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
};
