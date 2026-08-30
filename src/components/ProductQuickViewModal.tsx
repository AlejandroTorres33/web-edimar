import { useEffect, useRef, useCallback } from 'react';
import { Product } from '../types';
import { X, Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({ product, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (e.key === 'Tab' && modalRef.current) {
      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }, [onClose]);

  useEffect(() => {
    if (product) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [product, handleKeyDown]);

  return (
    <AnimatePresence>
      {product && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista rápida de ${product.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark max-w-4xl w-full overflow-hidden shadow-2xl z-10 my-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Cerrar vista rápida"
              className="absolute top-4 right-4 z-20 p-2 bg-white/80 dark:bg-border-dark/80 text-heading dark:text-body-dark hover:text-brand rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              
              {/* Product Image */}
              <div className="relative aspect-square bg-surface-alt dark:bg-surface-dark-muted overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-brand text-white text-[10px] font-sans tracking-widest uppercase px-3 py-1 font-bold">
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Product Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between text-left space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.25em] font-sans text-brand font-semibold">
                      BOTANICAL ARRANGEMENT
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-heading dark:text-heading-dark font-normal mt-1">
                      {product.name}
                    </h2>
                  </div>

                  {/* Included Stems */}
                  <div>
                    <h4 className="text-xs uppercase font-sans font-semibold tracking-wider text-muted dark:text-muted-dark mb-2 flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                      <span>Included Stems & Foliage</span>
                    </h4>
                    <ul className="grid grid-cols-2 gap-1.5 text-xs text-caption dark:text-caption-dark font-sans">
                      {product.stems.map((stem, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <span className="w-1 h-1 rounded-full bg-brand" aria-hidden="true" />
                          <span>{stem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quote Button */}
                  <a
                    href={`https://wa.me/573115113891?text=Hola%2C%20estoy%20interesado%20en%20el%20arreglo%20%22${encodeURIComponent(product.name)}%22`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full py-3 bg-heading dark:bg-surface text-surface dark:text-heading text-xs uppercase tracking-wider font-semibold hover:bg-brand dark:hover:bg-brand dark:hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Cotiza este arreglo</span>
                  </a>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
