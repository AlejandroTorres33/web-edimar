import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';
import { EditorialPageHero } from './EditorialPageHero';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Florist',
  name: 'Floristería EDIMAR',
  image: '/heroImagenNegocio.jpg',
  url: 'https://floristeriaedimar.com',
  telephone: '+573115113891',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. 42 N° 25-39, Barrio La Grama',
    addressLocality: 'Villavicencio',
    addressRegion: 'Meta',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 4.158156,
    longitude: -73.63644,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:00',
      closes: '16:00',
    },
  ],
  sameAs: [],
};

const mapUrl = 'https://maps.google.com/?q=4.158156,-73.63644';

export const ContactPage: React.FC = () => (
  <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
    </Helmet>

    <EditorialPageHero
      eyebrow="Estamos en Villavicencio, Meta"
      title="Ven a elegir tus flores."
      description="Visítanos en La Grama, llámanos o encuentra la ruta hasta nuestra tienda. Estaremos felices de ayudarte con tu próximo detalle."
      image={BOTANICAL_BANNER_IMAGE}
    >
      <div className="flex flex-wrap gap-3">
        <a
          href="tel:+573115113891"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-light px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#1D2923] transition-colors hover:bg-white"
        >
          Llamar a la floristería
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
        >
          Cómo llegar
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </EditorialPageHero>

    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
        <section aria-labelledby="contact-details-heading">
          <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
            Ven a saludarnos
          </p>
          <h2 id="contact-details-heading" className="font-serif text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl">
            Estamos cerca para ayudarte.
          </h2>
          <p className="mt-4 text-sm leading-7 text-subtle dark:text-subtle-dark">
            Nos encontrarás en el barrio La Grama, a media cuadra arriba del restaurante COCO&apos;S, diagonal a la funeraria Los Olivos.
          </p>

          <dl className="mt-8 space-y-3">
            <div className="flex gap-4 rounded-2xl border border-border bg-white p-4 dark:border-border-dark dark:bg-surface-dark-alt sm:p-5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-heading dark:text-heading-dark">
                  Dirección
                </dt>
                <dd className="mt-1 text-sm leading-6 text-subtle dark:text-subtle-dark">
                  Av. 42 N° 25-39, Barrio La Grama, Villavicencio, Meta
                </dd>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-border bg-white p-4 dark:border-border-dark dark:bg-surface-dark-alt sm:p-5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-heading dark:text-heading-dark">
                  Teléfono
                </dt>
                <dd className="mt-1">
                  <a
                    href="tel:+573115113891"
                    className="inline-flex min-h-11 items-center text-sm text-subtle underline decoration-brand/50 underline-offset-4 hover:text-brand dark:text-subtle-dark dark:hover:text-brand-light"
                  >
                    +57 (311) 511 3891
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-border bg-white p-4 dark:border-border-dark dark:bg-surface-dark-alt sm:p-5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-heading dark:text-heading-dark">
                  Horario
                </dt>
                <dd className="mt-1 text-sm leading-6 text-subtle dark:text-subtle-dark">
                  Lunes a sábado · 8:00 a. m. – 7:00 p. m.
                  <br />
                  Domingo · 8:00 a. m. – 4:00 p. m.
                </dd>
              </div>
            </div>
          </dl>
        </section>

        <section aria-label="Mapa para llegar a Floristería Edimar">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border bg-surface-alt dark:border-border-dark dark:bg-surface-dark-muted lg:aspect-auto lg:min-h-[34rem]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d418.27406091987984!2d-73.63644042723028!3d4.158156092203486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2dec7db528d3%3A0x750552bdbf4acd10!2sFlorister%C3%ADa%20EDIMAR%20-%20Villavicencio!5e0!3m2!1ses-419!2sco!4v1787266792471!5m2!1ses-419!2sco"
              width="100%"
              height="100%"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Mapa de ubicación de Floristería Edimar en Villavicencio"
            />
          </div>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-heading transition-colors hover:text-brand dark:text-heading-dark dark:hover:text-brand-light"
          >
            Abrir mapa en Google Maps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  </div>
);
