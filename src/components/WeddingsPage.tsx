import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OCCASIONS_IMAGE } from '../data/products';
import { WeddingInquiry } from '../types';
import { Calendar, HeartHandshake, Sparkles, ArrowLeft } from 'lucide-react';

const WHATSAPP_NUMBER = '573115113891';

export const WeddingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<WeddingInquiry>({
    name: '',
    phone: '',
    eventDate: '',
    venueLocation: '',
    guestCount: 100,
    floralServicesNeeded: ['Ramo de Novia', 'Centros de Mesa'],
    colorPalette: 'Rosa Pálido, Nude y Rosa Empolvado',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = ['Hola, me gustaría solicitar una consulta de boda.', ''];
    lines.push(`*Nombre:* ${formData.name}`);
    if (formData.eventDate) lines.push(`*Fecha:* ${formData.eventDate}`);
    if (formData.venueLocation) lines.push(`*Ubicación:* ${formData.venueLocation}`);
    if (formData.floralServicesNeeded.length > 0) {
      lines.push(`*Servicios:* ${formData.floralServicesNeeded.join(', ')}`);
    }
    if (formData.notes) lines.push(`*Notas:* ${formData.notes}`);

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleCheckboxToggle = (service: string) => {
    setFormData((prev) => {
      const exists = prev.floralServicesNeeded.includes(service);
      return {
        ...prev,
        floralServicesNeeded: exists
          ? prev.floralServicesNeeded.filter((s) => s !== service)
          : [...prev.floralServicesNeeded, service],
      };
    });
  };

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      
      {/* Weddings Hero */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={OCCASIONS_IMAGE}
          alt="Wedding floral styling by Floristería Edimar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-5xl mx-auto px-4">
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-sans text-muted-dark hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Servicios</span>
          </button>
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.35em] font-sans font-medium text-brand-light">
              BODAS Y EVENTOS FLORALES
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] font-light uppercase">
              CELEBRA EN FLOR
            </h1>
            <p className="font-sans text-xs sm:text-sm tracking-widest text-muted-dark max-w-2xl mx-auto leading-relaxed">
              Desde ceremonias íntimas hasta grandes celebraciones, diseñamos arreglos florales personalizados según tu visión.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Service Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <HeartHandshake className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Consultoría Personalizada</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Colaboramos estrechamente en muestras de color, selección de flor e imagenes de inspiración para que se adapten a la estética de tu espacio.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <Sparkles className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Arreglos Personalizados</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Arreglos florales, arcos de ceremonia, pasarelas y centros de mesa acorde a tu visión.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <Calendar className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Coordinación del Día</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Entrega completa gestionado por nuestro equipo.
            </p>
          </div>
        </div>

        {/* Wedding Inquiry Form */}
        <div className="max-w-3xl mx-auto bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark p-8 sm:p-12 shadow-sm">
          <div className="text-center mb-10 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.15em] text-heading dark:text-heading-dark font-normal uppercase">
              SOLICITUD DE CONSULTA DE BODA
            </h2>
            <p className="font-sans text-xs text-caption dark:text-caption-dark">
              Cuéntanos sobre tu fecha próxima y tus aspiraciones florales. Responderemos dentro de 24 horas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <label htmlFor="wedding-name" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Nombre Completo *
              </label>
              <input
                id="wedding-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                placeholder="ej. Clara & Mateo"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="wedding-date" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                  Fecha del Evento *
                </label>
                <input
                  id="wedding-date"
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="wedding-venue" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                  Ubicación del Lugar
                </label>
                <input
                  id="wedding-venue"
                  type="text"
                  value={formData.venueLocation}
                  onChange={(e) => setFormData({ ...formData, venueLocation: e.target.value })}
                  className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                  placeholder="Ciudad, Hacienda o nombre del resort"
                />
              </div>
            </div>

            <div>
              <label htmlFor="wedding-services" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Servicios Deseados
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Ramo de Novia', 'Flores de Dama de Honor', 'Botonaduras', 'Arco de Ceremonia', 'Centros de Mesa', 'Otro'].map(
                  (svc) => (
                    <label key={svc} className="flex items-center space-x-2 text-xs text-subtle dark:text-subtle-dark cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.floralServicesNeeded.includes(svc)}
                        onChange={() => handleCheckboxToggle(svc)}
                        className="accent-brand"
                      />
                      <span>{svc}</span>
                    </label>
                  )
                )}
              </div>
            </div>

            <div>
              <label htmlFor="wedding-notes" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Notas Adicionales / Descripción de la Visión
              </label>
              <textarea
                id="wedding-notes"
                rows={4}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                placeholder="Compartenos más detalles de tu decoración..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-hover text-white text-xs tracking-[0.25em] font-sans font-semibold uppercase py-3.5 transition-colors"
            >
              SOLICITAR CONSULTA
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
