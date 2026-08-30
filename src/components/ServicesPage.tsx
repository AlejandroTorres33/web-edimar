import { useNavigate } from 'react-router-dom';
import { OCCASIONS_IMAGE, BOTANICAL_BANNER_IMAGE } from '../data/products';
import { HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import { smoothScrollTo } from '../hooks/useReducedMotion';

const services = [
  {
    id: 'weddings',
    title: 'BODAS',
    subtitle: 'Flores de Novia a Medida',
    description: 'Desde ceremonias íntimas hasta grandes celebraciones, diseños botánicos personalizados según tu visión de boda.',
    image: OCCASIONS_IMAGE,
    features: ['Ramo de Novia', 'Arco de Ceremonia', 'Centros de Mesa', 'Pasarelas'],
    path: '/services/weddings',
  },
  {
    id: 'events',
    title: 'EVENTOS',
    subtitle: 'Eventos Corporativos y Privados',
    description: 'Eleva tus eventos corporativos, galas y fiestas privadas con impresionantes instalaciones florales que dejan una huella duradera.',
    image: BOTANICAL_BANNER_IMAGE,
    features: ['Estilo del Evento', 'Instalaciones Florales', 'Diseños Personalizados'],
    path: '/services/events',
  },
];

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      
      {/* Services Hero */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Floristería Edimar floral services"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] font-sans font-medium text-brand-light">
            NUESTROS SERVICIOS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] font-normal text-white uppercase">
            ARTE FLORAL
          </h1>
          <p className="font-sans text-xs sm:text-sm tracking-widest text-muted-dark max-w-2xl mx-auto leading-relaxed">
            Desde bodas hasta el lujo cotidiano, creamos experiencias florales que transforman espacios y celebran los momentos de la vida.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        {/* Service Cards */}
        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div className={`overflow-hidden bg-surface-alt dark:bg-surface-dark-muted ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.3em] font-sans font-semibold text-brand dark:text-brand-light">
                    {service.subtitle}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.15em] text-heading dark:text-heading-dark font-normal uppercase">
                    {service.title}
                  </h2>
                </div>

                <p className="font-sans text-sm text-subtle dark:text-subtle-dark leading-relaxed">
                  {service.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2 text-xs text-muted dark:text-muted-dark">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    navigate(service.path);
                    smoothScrollTo(0);
                  }}
                  className="inline-flex items-center space-x-2 bg-brand hover:bg-brand-hover text-white text-xs tracking-[0.2em] font-sans font-semibold uppercase px-8 py-3.5 transition-all duration-300 group"
                >
                  <span>SABER MÁS</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 pt-16 border-t border-border dark:border-border-dark">
          <div className="text-center mb-12 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.15em] text-heading dark:text-heading-dark font-normal uppercase">
              POR QUÉ ELEGIRNOS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center space-y-3">
              <HeartHandshake className="w-8 h-8 mx-auto text-brand" />
              <h3 className="font-serif text-lg text-heading dark:text-heading-dark">Servicio Personalizado</h3>
              <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
                Cada arreglo está diseñado a medida para reflejar tu estilo y visión únicos.
              </p>
            </div>

            <div className="text-center space-y-3">
              <Sparkles className="w-8 h-8 mx-auto text-brand" />
              <h3 className="font-serif text-lg text-heading dark:text-heading-dark">Calidad Premium</h3>
              <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
                Seleccionamos las flores estacionales más frescas.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
