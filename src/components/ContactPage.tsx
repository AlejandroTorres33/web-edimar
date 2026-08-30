import { Helmet } from 'react-helmet-async';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';
import { MapPin, Phone, Clock } from 'lucide-react';

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Florist",
  "name": "Floristería EDIMAR",
  "image": "/heroImagenNegocio.jpg",
  "url": "https://floristeriaedimar.com",
  "telephone": "+573115113891",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. 42 N° 25-39, Barrio La Grama",
    "addressLocality": "Villavicencio",
    "addressRegion": "Meta",
    "addressCountry": "CO"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 4.158156,
    "longitude": -73.63644
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "08:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "08:00",
      "closes": "16:00"
    }
  ],
  "sameAs": []
};

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>
      
      {/* Contact Header */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Contacto Floristería Edimar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] font-sans font-medium text-brand-light">
            CONTÁCTANOS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] text-white font-normal uppercase">
            VISITANOS
          </h1>
          <p className="font-sans text-xs sm:text-sm text-muted-dark max-w-md mx-auto leading-relaxed">
            Conoce todo lo que tenemos para ofrecer.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Store Info & Map */}
          <div className="space-y-8 text-left">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-heading dark:text-heading-dark mb-4">
                Floristería EDIMAR
              </h2>
              <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed max-w-md">
                Estamos ubicados estratégicamente para atenderte en nuestra tienda física, diagonal a la funeraria Los Olivos (La Grama), media cuadra arriba del restaurante COCO'S. Visítanos o contáctanos para permitirnos ser parte de tus celebraciones y fechas especiales.
              </p>
            </div>

            <div className="space-y-4 text-xs font-sans text-muted dark:text-muted-dark">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-heading dark:text-heading-dark">Dirección:</strong>
                  <span>Av. 42 N° 25-39, Barrio La Grama, Villavicencio, Meta, Colombia</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-heading dark:text-heading-dark">Teléfono:</strong>
                  <span>+57 (311) 5113891</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-heading dark:text-heading-dark">Horario:</strong>
                  <span>Lunes – Sábado: 8:00 AM – 7:00 PM</span><br />
                  <span>Domingo: 8:00 AM – 4:00 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Map */}
          <div className="w-full h-full min-h-[400px] bg-surface-alt dark:bg-surface-dark-muted border border-border dark:border-border-dark relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d418.27406091987984!2d-73.63644042723028!3d4.158156092203486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2dec7db528d3%3A0x750552bdbf4acd10!2sFlorister%C3%ADa%20EDIMAR%20-%20Villavicencio!5e0!3m2!1ses-419!2sco!4v1787266792471!5m2!1ses-419!2sco"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Ubicación Floristería EDIMAR"
            />
          </div>

        </div>
      </div>
    </div>
  );
};
