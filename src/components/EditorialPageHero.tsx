import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { smoothScrollTo } from '../hooks/useReducedMotion';

interface EditorialPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  backLink?: { to: string; label: string };
  children?: ReactNode;
}

export const EditorialPageHero: React.FC<EditorialPageHeroProps> = ({
  eyebrow,
  title,
  description,
  image,
  backLink,
  children,
}) => (
  <header className="relative isolate overflow-hidden bg-[#1D2923] text-white">
    <img
      src={image}
      alt=""
      aria-hidden="true"
      loading="eager"
      className="absolute inset-0 h-full w-full object-cover opacity-35"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-r from-[#18221D]/95 via-[#18221D]/80 to-[#18221D]/45"
    />

    <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {backLink && (
        <Link
          to={backLink.to}
          onClick={() => smoothScrollTo(0)}
          className="mb-9 inline-flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLink.label}
        </Link>
      )}

      <div className="max-w-3xl">
        <p className="section-eyebrow mb-4 text-brand-light">
          {eyebrow}
        </p>
        <h1 className="font-serif text-balance text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="section-description mt-5 text-sm text-white/75 sm:text-base">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  </header>
);
