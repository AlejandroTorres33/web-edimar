import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';
import { EventInquiry } from '../types';
import { Palette, Flower2, ClipboardCheck, ArrowLeft } from 'lucide-react';

const WHATSAPP_NUMBER = '573115113891';

export const EventsPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<EventInquiry>({
    name: '',
    eventDate: '',
    eventType: '',
    venueLocation: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = ['Hola, me gustaría solicitar una consulta de evento.', ''];
    lines.push(`*Nombre:* ${formData.name}`);
    if (formData.eventDate) lines.push(`*Fecha:* ${formData.eventDate}`);
    if (formData.venueLocation) lines.push(`*Ubicación:* ${formData.venueLocation}`);
    if (formData.eventType) lines.push(`*Tipo de Evento:* ${formData.eventType}`);
    if (formData.notes) lines.push(`*Notas:* ${formData.notes}`);

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen transition-colors duration-300">
      
      {/* Events Hero */}
      <div className="relative py-20 sm:py-28 bg-body dark:bg-surface-dark-alt text-white overflow-hidden">
        <img
          src={BOTANICAL_BANNER_IMAGE}
          alt="Floristería Edimar eventos corporativos y privados"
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
              EVENTOS CORPORATIVOS Y PRIVADOS
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.2em] font-light uppercase">
              TRANSFORMA TU EVENTO
            </h1>
            <p className="font-sans text-xs sm:text-sm tracking-widest text-muted-dark max-w-2xl mx-auto leading-relaxed">
              Eleva tus eventos corporativos, galas y fiestas privadas con impresionantes instalaciones florales que dejan una huella duradera.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Service Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <Palette className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Diseño de Eventos</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Creamos conceptos florales personalizados que reflejan la identidad de tu marca o la temática de tu celebración.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <Flower2 className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Instalaciones Florales</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Arreglos escénicos, centros de mesa, ramos de mesa y instalaciones florales impactantes para cada espacio.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark-alt p-8 border border-border dark:border-border-dark text-center space-y-3">
            <ClipboardCheck className="w-8 h-8 mx-auto text-brand" />
            <h3 className="font-serif text-xl text-heading dark:text-heading-dark">Coordinación Completa</h3>
            <p className="font-sans text-xs text-caption dark:text-caption-dark leading-relaxed">
              Entrega completa gestionado por nuestro equipo.
            </p>
          </div>
        </div>

        {/* Event Inquiry Form */}
        <div className="max-w-3xl mx-auto bg-white dark:bg-surface-dark-alt border border-border dark:border-border-dark p-8 sm:p-12 shadow-sm">
          <div className="text-center mb-10 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.15em] text-heading dark:text-heading-dark font-normal uppercase">
              SOLICITUD DE CONSULTA DE EVENTO
            </h2>
            <p className="font-sans text-xs text-caption dark:text-caption-dark">
              Cuéntanos sobre tu evento y te responderemos dentro de 24 horas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <label htmlFor="event-name" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Nombre de Contacto *
              </label>
              <input
                id="event-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                placeholder="ej. María García / Empresa XYZ"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="event-date" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                  Fecha del Evento *
                </label>
                <input
                  id="event-date"
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="event-venue" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                  Ubicación del Lugar
                </label>
                <input
                  id="event-venue"
                  type="text"
                  value={formData.venueLocation}
                  onChange={(e) => setFormData({ ...formData, venueLocation: e.target.value })}
                  className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
                  placeholder="Ciudad, Salón, Hotel o dirección"
                />
              </div>
            </div>

            <div>
              <label htmlFor="event-type" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Tipo de Evento
              </label>
              <select
                id="event-type"
                value={formData.eventType}
                onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                className="w-full bg-surface dark:bg-surface-dark-muted border border-border dark:border-border-input-dark px-4 py-2.5 text-xs text-body dark:text-body-dark focus:outline-none focus:border-brand"
              >
                <option value="">Seleccionar tipo...</option>
                <option value="Gala Corporativa">Gala Corporativa</option>
                <option value="Lanzamiento de Producto">Lanzamiento de Producto</option>
                <option value="Fiesta Privada">Fiesta Privada</option>
                <option value="Evento Social">Evento Social</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div>
              <label htmlFor="event-notes" className="block text-xs uppercase tracking-wider font-sans font-semibold text-muted dark:text-muted-dark mb-2">
                Notas Adicionales / Descripción de la Visión
              </label>
              <textarea
                id="event-notes"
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
