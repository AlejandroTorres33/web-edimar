import { HERO_BOUQUET_IMAGE, BOTANICAL_BANNER_IMAGE } from '../data/products';
import { Heart, Leaf, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      
      {/* About Header */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Historia floral de Floristería Edimar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] font-sans font-medium text-brand-light">
            CONOCENOS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] text-white font-normal uppercase">
            NOSOTROS
          </h1>
          <p className="font-sans text-xs sm:text-sm text-muted-dark max-w-lg mx-auto leading-relaxed">
            Fundada con pasión, Floristería Edimar lleva la belleza orgánica y poética a los espacios cotidianos.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Sobre Nosotros</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-heading dark:text-heading-dark font-normal">
              El arte de transformar sentimientos en flores
            </h2>
            <p className="font-sans text-sm text-subtle dark:text-subtle-dark leading-relaxed">
              En Floristería EDIMAR, creemos que cada flor tiene el poder de comunicar lo que las palabras a veces no alcanzan a expresar. Somos una empresa familiar ubicada en el corazón de Villavicencio, Meta, apasionada por el arte floral y comprometida con acompañar a nuestra comunidad en los momentos más importantes de sus vidas.
            </p>
            <p className="font-sans text-sm text-subtle dark:text-subtle-dark leading-relaxed">
              Nuestra historia nació del amor por la naturaleza y el deseo de crear experiencias mágicas a través de los colores, texturas y aromas de nuestras flores. Desde nuestros inicios, nos hemos consolidado como un referente de confianza en la ciudad, trabajando con dedicación para ofrecer diseños exclusivos, decoraciones para eventos y detalles personalizados de la más alta calidad.
            </p>
          </div>

          <div className="aspect-[4/3] overflow-hidden bg-surface-alt dark:bg-surface-dark-muted">
            <img
              src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnfERx6etspTS68O3xqHUbQ4snrP0zfquLXSQbBRNu6X75Dq3zRZyCKoDieDVLrM1EMSRx3lI9RkJ3jOosdktXBl3UQ2xoEjrFo0TD-9myn4uJiYRejxngTuNxb9aR3AkbhArOdn5f-4PPE=w408-h306-k-no"
              alt="Atelier floral de Floristería Edimar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-border dark:border-border-dark">
          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark space-y-3">
            <Leaf className="w-8 h-8 text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Calidad y Frescura</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark">
              Seleccionamos minuciosamente cada flor para asegurar que tus arreglos luzcan perfectos, radiantes y duren mucho más tiempo.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark space-y-3">
            <Heart className="w-8 h-8 text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Creatividad y Pasión</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark">
              Nos capacitamos constantemente en tendencias de arte floral para ofrecerte desde ramos clásicos hasta las decoraciones más vanguardistas.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark space-y-3">
            <Award className="w-8 h-8 text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Compromiso con nuestros clientes</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark">
              Nos enorgullece atender a toda nuestra gente mediante un servicio personalizad, seguro y con la calidez que nos caracteriza.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
