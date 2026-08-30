import { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { Eye } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';

interface ShopPageProps {
  onQuickView: (product: Product) => void;
  initialCategory?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onQuickView, initialCategory = 'all' }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'TODOS' },
    { id: 'occasions', label: 'EVENTOS & OCASIONES' },
    { id: 'casual', label: 'CASUALES' },
    { id: 'bouquet', label: 'BOUQUETS' },
  ];

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.stems.some((s) => s.toLowerCase().includes(q))
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      
      {/* Top Header Banner matching Image 2 */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Catálogo floral de Floristería Edimar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] font-sans font-medium text-brand-light">
            EXPLORA NUESTRA COLECCIÓN
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] text-white font-normal uppercase">
            CATALOGO FLORAL
          </h1>
          <p className="font-sans text-xs sm:text-sm text-muted-dark max-w-xl mx-auto leading-relaxed">
            Cada arreglo es elaborado artesanalmente por nuestros maestros floristas con flores de temporada y sostenibles.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 py-10 sm:py-16">
        
        {/* Filter and Sorting Controls Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-8 border-b border-border dark:border-border-dark mb-10">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs uppercase tracking-[0.15em] font-sans px-4 py-2 transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-heading dark:bg-heading-dark text-white dark:text-heading font-semibold'
                    : 'bg-surface-alt dark:bg-surface-dark-muted text-subtle dark:text-caption-dark hover:bg-surface-alt dark:hover:bg-border-dark'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Filtrar flores..."
              aria-label="Filtrar arreglos florales"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark px-3.5 py-1.5 text-xs text-heading dark:text-body-dark placeholder-caption-dark focus:outline-none focus:border-brand w-full sm:w-48"
            />
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="font-serif text-2xl text-caption dark:text-caption-dark">No hay arreglos que coincidan con tu filtro.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-xs uppercase tracking-widest text-brand font-semibold underline"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark p-4 rounded-none hover:shadow-lg transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden bg-surface-alt dark:bg-surface-dark-muted mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-brand text-white text-[10px] uppercase font-sans tracking-widest px-2.5 py-1 font-semibold">
                      {product.tag}
                    </span>
                  )}

                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => onQuickView(product)}
                      className="p-2.5 bg-white/90 dark:bg-border-dark/90 text-heading dark:text-body-dark hover:text-brand rounded-full shadow-md transition-transform hover:scale-110"
                      aria-label={`Vista rápida ${product.name}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-heading dark:text-heading-dark font-medium leading-snug">
                      {product.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
