import { Helmet } from 'react-helmet-async';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { Eye } from 'lucide-react';

interface FeaturedArrangementsProps {
  onQuickView: (product: Product) => void;
  limit?: number;
}

export const FeaturedArrangements: React.FC<FeaturedArrangementsProps> = ({ onQuickView, limit = 4 }) => {
  const featuredProducts = PRODUCTS.slice(0, limit);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Arreglos Destacados - Floristería Edimar",
    "itemListElement": featuredProducts.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Product",
        "name": p.name,
        "image": p.image,
        "description": `Arreglo floral con ${p.stems.join(', ')}`,
        "brand": {
          "@type": "Brand",
          "name": "Floristería Edimar"
        }
      }
    }))
  };

  return (
    <section className="py-16 md:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-brand dark:text-brand-light">
            NUESTRAS SELECCIONES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] text-heading dark:text-heading-dark font-normal uppercase">
            ARREGLOS DESTACADOS
          </h2>
          <div className="w-12 h-0.5 bg-brand mx-auto mt-4" />
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark p-4 rounded-none hover:shadow-lg transition-all duration-300"
            >
              {/* Product Thumbnail & Overlay Icons */}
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

                {/* Quick Action Overlay Buttons */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => onQuickView(product)}
                    className="p-2.5 bg-white/90 dark:bg-border-dark/90 text-heading dark:text-body-dark hover:text-brand rounded-full shadow-md transition-transform hover:scale-110"
                    aria-label={`Quick view ${product.name}`}
                    title="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between space-y-3 text-left">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl text-heading dark:text-heading-dark font-medium leading-snug">
                    {product.name}
                  </h3>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
