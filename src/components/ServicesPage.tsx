import { Link } from 'react-router-dom';
import { ArrowUpRight, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE, HERO_BOUQUET_IMAGE } from '../data/products';
import { smoothScrollTo } from '../hooks/useReducedMotion';
import { EditorialPageHero } from './EditorialPageHero';

const services = [
  {
    id: 'weddings',
    number: '01',
    eyebrow: 'Para celebrar el amor',
    title: 'Bodas con intención',
    description:
      'Diseñamos la atmósfera floral de tu día: desde el ramo de novia hasta los centros de mesa y la ceremonia.',
    image: HERO_BOUQUET_IMAGE,
    imageAlt: 'Ramo de novia en tonos suaves',
    features: ['Ramos de novia', 'Ceremonia', 'Centros de mesa', 'Acompañamiento'],
    link: '/services/weddings',
    action: 'Planear mi boda',
  },
  {
    id: 'events',
    number: '02',
    eyebrow: 'Para reunirnos y celebrar',
    title: 'Eventos memorables',
    description:
      'Creamos composiciones e instalaciones que dan carácter a reuniones corporativas, galas y celebraciones privadas.',
    image: BOTANICAL_BANNER_IMAGE,
    imageAlt: 'Composición botánica para un evento',
    features: ['Diseño floral', 'Instalaciones', 'Mesas y escenarios', 'Montaje'],
    link: '/services/events',
    action: 'Diseñar mi evento',
  },
];

const promises = [
  {
    icon: HeartHandshake,
    title: 'Escuchamos tu idea',
    description: 'Cada propuesta parte de la ocasión, el espacio y lo que quieres transmitir.',
  },
  {
    icon: Leaf,
    title: 'Elegimos con cuidado',
    description: 'Trabajamos con flores de temporada y composiciones pensadas para cada entorno.',
  },
  {
    icon: Sparkles,
    title: 'Cuidamos los detalles',
    description: 'Te acompañamos desde el primer concepto hasta la entrega de cada arreglo.',
  },
];

export const ServicesPage: React.FC = () => (
  <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
    <EditorialPageHero
      eyebrow="Diseño floral para momentos importantes"
      title="Diseñamos la atmósfera de tus momentos."
      description="Bodas, celebraciones y espacios que merecen sentirse únicos. Cuéntanos qué imaginas y lo convertimos en flores."
      image={BOTANICAL_BANNER_IMAGE}
    >
      <a
        href="#servicios-destacados"
        className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-light px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#1D2923] transition-colors hover:bg-white"
      >
        Explorar servicios
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </EditorialPageHero>

    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <section id="servicios-destacados" aria-labelledby="services-heading">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
            Nuestro trabajo
          </p>
          <h2
            id="services-heading"
            className="font-serif text-balance text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl"
          >
            Una propuesta floral para cada historia.
          </h2>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="grid overflow-hidden rounded-[1.75rem] border border-border bg-white dark:border-border-dark dark:bg-surface-dark-alt lg:grid-cols-2"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-surface-alt dark:bg-surface-dark-muted lg:aspect-auto ${index % 2 ? 'lg:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5 rounded-full bg-surface/95 px-4 py-2 font-serif text-lg text-heading">
                  {service.number}
                </span>
              </div>

              <div className={`flex flex-col justify-center p-6 sm:p-10 lg:p-14 ${index % 2 ? 'lg:order-1' : ''}`}>
                <p className="section-eyebrow text-brand dark:text-brand-light">
                  {service.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-subtle dark:text-subtle-dark">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full bg-surface-alt px-3 py-2 text-xs text-muted dark:bg-surface-dark-muted dark:text-muted-dark"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={service.link}
                  onClick={() => smoothScrollTo(0)}
                  className="mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-heading px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand dark:bg-heading-dark dark:text-heading dark:hover:bg-brand dark:hover:text-white"
                >
                  {service.action}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-14 dark:border-border-dark sm:mt-24 sm:pt-20" aria-labelledby="service-promise-heading">
        <div className="mb-9 max-w-xl">
          <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
            De la primera idea al último pétalo
          </p>
          <h2 id="service-promise-heading" className="font-serif text-3xl font-normal text-heading dark:text-heading-dark sm:text-4xl">
            Un proceso cercano, de principio a fin.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-border bg-white p-6 dark:border-border-dark dark:bg-surface-dark-alt sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                <span className="font-serif text-lg text-caption dark:text-caption-dark">0{index + 1}</span>
              </div>
              <h3 className="font-serif text-2xl text-heading dark:text-heading-dark">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-subtle dark:text-subtle-dark">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  </div>
);
