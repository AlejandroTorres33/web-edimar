import { useNavigate } from 'react-router-dom';
import { CASUAL_IMAGE, OCCASIONS_IMAGE } from '../data/products';
import { smoothScrollTo } from '../hooks/useReducedMotion';

export const CategoryGrid: React.FC = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'fresh-blooms',
      title: 'FLORES FRESCAS',
      image: CASUAL_IMAGE,
      linkText: 'Ver Catalogo',
      path: '/flowers',
    },
    {
      id: 'occasions',
      title: 'OCASIONES ESPECIALES',
      image: OCCASIONS_IMAGE,
      linkText: 'Explorar Servicios',
      path: '/services',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300 border-t border-border dark:border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                navigate(cat.path);
                smoothScrollTo(0);
              }}
              className="group cursor-pointer flex flex-col items-center text-center space-y-4 bg-transparent border-none p-0"
            >
              {/* Card Image Container */}
              <div className="w-full aspect-[4/3] sm:aspect-square overflow-hidden bg-surface-alt dark:bg-surface-dark-muted">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Card Title */}
              <h3 className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-heading dark:text-heading-dark font-normal uppercase pt-2">
                {cat.title}
              </h3>

              {/* Underlined Link */}
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-muted dark:text-muted-subtle-dark group-hover:text-brand dark:group-hover:text-brand-light underline underline-offset-4 decoration-brand/50 group-hover:decoration-brand transition-all font-medium">
                {cat.linkText}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
