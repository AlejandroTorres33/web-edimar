import { Instagram, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface dark:bg-surface-dark border-t border-border dark:border-border-dark transition-colors duration-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Brand */}
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.25em] text-heading dark:text-heading-dark font-normal uppercase">
              FLORISTERÍA EDIMAR
            </h2>
            <p className="font-serif italic text-xs text-caption dark:text-caption-dark">
              Botanical Minimalism & Fine Floral Artistry
            </p>
          </div>

          {/* Right Column - Social Icons & Copyright */}
          <div className="flex flex-col items-start md:items-end space-y-8">
            
            {/* Social Icons */}
            <div className="flex items-center space-x-6 text-muted dark:text-muted-dark">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-brand transition-colors p-1"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://maps.app.goo.gl/YYuS8RJaSPM546Ks8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps - Ubicación"
                className="hover:text-brand transition-colors p-1"
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-[11px] font-sans text-caption-dark dark:text-copyright-dark">
              © {new Date().getFullYear()} FLORISTERÍA EDIMAR. All rights reserved.
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
};
