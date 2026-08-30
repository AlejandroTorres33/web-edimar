import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export const FloatingContactButton: React.FC = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/573115113891?text=Hola%2C%20estoy%20interesado%2F%20en%20sus%20arreglos%20florales', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.button
        id="floating-contact-btn"
        onClick={handleWhatsApp}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center space-x-2.5 bg-heading dark:bg-surface text-surface dark:text-heading px-4 py-3 shadow-2xl border border-brand/40 hover:border-brand transition-all duration-300 font-sans text-xs tracking-wider uppercase font-semibold"
        aria-label="Contactar Floristería Edimar por WhatsApp"
      >
        <div className="relative flex items-center justify-center">
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand rounded-full animate-ping" />
          <span className="w-2 h-2 bg-brand rounded-full" />
          <MessageSquare className="w-4 h-4 ml-1.5 text-brand" aria-hidden="true" />
        </div>
        <span className="hidden sm:inline-block font-medium">WhatsApp</span>
      </motion.button>
    </div>
  );
};
