import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone } from 'lucide-react';

const footerLinks = [
  { to: '/flowers', label: 'Catálogo floral' },
  { to: '/services', label: 'Servicios' },
  { to: '/about', label: 'Nuestra historia' },
  { to: '/contact', label: 'Visítanos' },
];

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 bg-[#1D2923] text-white">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="/logo.png"
              alt=""
              width="72"
              height="72"
              loading="lazy"
              className="h-16 w-16 object-contain"
            />
            <span>
              <span className="block font-serif text-2xl tracking-[0.12em]">EDIMAR</span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.12em] text-white/65">
                Expertos en arte floral
              </span>
            </span>
          </Link>
          <p className="mt-3 max-w-sm font-serif text-lg italic leading-7 text-white/70">
            Arte floral para los momentos que merecen recordarse.
          </p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B766]">
            Explora
          </h2>
          <ul className="mt-4 space-y-2">
            {footerLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex min-h-11 items-center text-sm text-white/75 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B766]">
            Ven a saludarnos
          </h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6 text-white/75">
            <p>Av. 42 N° 25-39, Barrio La Grama</p>
            <p>Villavicencio, Meta</p>
          </address>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="tel:+573115113891"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold text-white transition-colors hover:border-[#D6B766] hover:text-[#D6B766]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar
            </a>
            <a
              href="https://maps.app.goo.gl/YYuS8RJaSPM546Ks8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold text-white transition-colors hover:border-[#D6B766] hover:text-[#D6B766]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Cómo llegar
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Floristería Edimar. Todos los derechos reservados.</p>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram de Floristería Edimar"
          className="inline-flex min-h-11 w-fit items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <Instagram className="h-4 w-4" aria-hidden="true" />
          Síguenos en Instagram
        </a>
      </div>
    </div>
  </footer>
);
