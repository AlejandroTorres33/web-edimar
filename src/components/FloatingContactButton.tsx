import { ArrowUpRight, MessageCircle } from 'lucide-react';

export const FloatingContactButton: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <a
        id="floating-contact-btn"
        href="https://wa.me/573115113891?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20sus%20arreglos%20florales."
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-brand-light/70 bg-surface py-1.5 pl-1.5 pr-4 text-heading shadow-xl shadow-[#172019]/15 transition-transform hover:-translate-y-0.5 hover:border-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-surface-dark-alt dark:text-heading-dark"
        aria-label="Escríbenos por WhatsApp; se abre en una pestaña nueva"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-[#123320] shadow-inner">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-bold tracking-wide">WhatsApp</span>
          <span className="mt-0.5 hidden text-[10px] text-muted dark:text-muted-dark sm:block">
            Atención directa
          </span>
        </span>
        <ArrowUpRight
          className="ml-1 h-4 w-4 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
};
