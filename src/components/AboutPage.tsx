import { Award, Heart, Leaf } from 'lucide-react';
import { CASUAL_IMAGE, HERO_BOUQUET_IMAGE } from '../data/products';
import { EditorialPageHero } from './EditorialPageHero';

const values = [
  {
    icon: Leaf,
    title: 'Flores elegidas con cuidado',
    description:
      'Seleccionamos cada flor y cada follaje pensando en su frescura, textura y armonía dentro del arreglo.',
  },
  {
    icon: Heart,
    title: 'Diseño con intención',
    description:
      'Escuchamos la historia detrás de cada encargo para crear piezas personales, no arreglos en serie.',
  },
  {
    icon: Award,
    title: 'Atención cercana',
    description:
      'Acompañamos a nuestra comunidad en Villavicencio con dedicación y cuidado en cada detalle.',
  },
];

export const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
    <EditorialPageHero
      eyebrow="Una floristería de familia en Villavicencio"
      title="Flores que cuentan lo que sentimos."
      description="En Edimar creemos que un detalle floral puede convertir un momento importante en un recuerdo que permanece."
      image={HERO_BOUQUET_IMAGE}
    />

    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <section className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16" aria-labelledby="story-heading">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-alt dark:bg-surface-dark-muted">
          <img
            src={CASUAL_IMAGE}
            alt="Ramo artesanal de flores frescas preparado en Edimar"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-xl bg-surface/95 px-4 py-3 text-heading sm:bottom-6 sm:left-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              Desde Villavicencio
            </p>
            <p className="mt-1 font-serif text-lg">Con cariño, en cada detalle</p>
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
            Nuestra historia
          </p>
          <h2 id="story-heading" className="font-serif text-balance text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl lg:text-5xl">
            El arte de transformar sentimientos en flores.
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-subtle dark:text-subtle-dark">
            <p>
              Somos una empresa familiar ubicada en Villavicencio, Meta. Nos mueve la idea de que cada flor puede decir algo que a veces cuesta poner en palabras.
            </p>
            <p>
              Creamos ramos y decoraciones para acompañar a nuestra comunidad en sus celebraciones y momentos importantes. Cada diseño nace de escuchar a quien lo encarga y elegir con cuidado sus colores, formas y flores.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border pt-12 dark:border-border-dark sm:pt-16" aria-labelledby="values-heading">
        <div className="mb-8 max-w-xl">
          <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
            Lo que nos guía
          </p>
          <h2 id="values-heading" className="font-serif text-3xl font-normal text-heading dark:text-heading-dark sm:text-4xl">
            La belleza está en cómo se hace sentir.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {values.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-border bg-white p-6 dark:border-border-dark dark:bg-surface-dark-alt sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                <span className="font-serif text-lg text-caption dark:text-caption-dark">0{index + 1}</span>
              </div>
              <h3 className="font-serif text-2xl leading-tight text-heading dark:text-heading-dark">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-subtle dark:text-subtle-dark">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  </div>
);
