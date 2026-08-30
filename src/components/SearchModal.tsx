import { useState, useEffect, useRef, useCallback } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const results = PRODUCTS.filter((p) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stems.some((s) => s.toLowerCase().includes(q))
    );
  });

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (e.key === 'Tab' && modalRef.current) {
      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'input, button, [tabindex]:not([tabindex="-1"])'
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
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      inputRef.current?.focus();
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Buscar productos"
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark max-w-2xl w-full p-6 shadow-2xl z-10 text-left space-y-4"
          >
            <div className="flex items-center space-x-3 pb-3 border-b border-border dark:border-border-dark">
              <Search className="w-5 h-5 text-brand" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre de arreglo, flor, tallo..."
                aria-label="Buscar arreglos florales"
                className="w-full bg-transparent text-sm sm:text-base text-heading dark:text-heading-dark placeholder-caption-dark focus:outline-none font-sans"
              />
              <button
                onClick={onClose}
                aria-label="Cerrar búsqueda"
                className="p-1 text-caption hover:text-brand"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Suggestions / Results */}
            <div className="max-h-96 overflow-y-auto space-y-3">
              {!query.trim() ? (
                <div className="py-8 text-center text-xs text-caption dark:text-caption-dark">
                  <p className="font-serif text-lg text-heading dark:text-heading-dark mb-2">Búsquedas populares</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['Rosas blancas', 'Eucalipto', 'Flores silvestres', 'Peonías', 'Bodas'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="bg-surface-alt dark:bg-surface-dark-muted px-3 py-1 text-[11px] font-sans text-muted dark:text-muted-dark hover:bg-brand hover:text-white transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-8 text-center text-xs text-caption dark:text-caption-dark">
                  No se encontraron arreglos con "{query}". Prueba con otro tipo de flor.
                </div>
              ) : (
                results.map((product) => (
                  <button
                    key={product.id}
                    className="flex items-center justify-between w-full p-3 hover:bg-surface dark:hover:bg-surface-dark-muted border border-transparent hover:border-border dark:hover:border-border-dark transition-colors text-left"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover bg-surface-alt"
                      />
                      <div>
                        <h4 className="font-serif text-base text-heading dark:text-heading-dark">
                          {product.name}
                        </h4>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
