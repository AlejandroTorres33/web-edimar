import { useState } from 'react';
import { ClipboardCheck, Flower2, Palette, Sparkles } from 'lucide-react';
import { BOTANICAL_BANNER_IMAGE } from '../data/products';
import { EventInquiry } from '../types';
import { EditorialPageHero } from './EditorialPageHero';

const WHATSAPP_NUMBER = '573115113891';
const inputClassName =
  'min-h-12 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base leading-6 text-heading placeholder:text-caption focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:border-border-input-dark dark:bg-surface-dark-muted dark:text-body-dark dark:placeholder:text-caption-dark sm:text-sm';
const labelClassName =
  'mb-2 block text-xs font-semibold tracking-wide text-heading dark:text-heading-dark';

const highlights = [
  {
    icon: Palette,
    title: 'Un concepto propio',
    description: 'Una propuesta floral alineada con la identidad de tu marca o el tono de tu celebración.',
  },
  {
    icon: Flower2,
    title: 'Piezas que transforman',
    description: 'Centros de mesa, arreglos de escenario e instalaciones para dar vida al espacio.',
  },
  {
    icon: ClipboardCheck,
    title: 'Coordinación cercana',
    description: 'Acordamos contigo los detalles y tiempos de montaje para el día del evento.',
  },
];

export const EventsPage: React.FC = () => {
  const [formData, setFormData] = useState<EventInquiry>({
    name: '',
    phone: '',
    eventDate: '',
    eventType: '',
    venueLocation: '',
    notes: '',
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const lines = [
      'Hola, me gustaría solicitar una consulta para un evento.',
      '',
      `*Nombre:* ${formData.name}`,
      `*Teléfono:* ${formData.phone}`,
    ];
    if (formData.eventDate) lines.push(`*Fecha:* ${formData.eventDate}`);
    if (formData.venueLocation) lines.push(`*Ubicación:* ${formData.venueLocation}`);
    if (formData.eventType) lines.push(`*Tipo de evento:* ${formData.eventType}`);
    if (formData.notes) lines.push(`*Notas:* ${formData.notes}`);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
      <EditorialPageHero
        eyebrow="Flores para reunirnos"
        title="Dale forma a un evento inolvidable."
        description="Diseñamos arreglos e instalaciones florales para eventos corporativos y celebraciones privadas en Villavicencio."
        image={BOTANICAL_BANNER_IMAGE}
        backLink={{ to: '/services', label: 'Todos los servicios' }}
      >
        <a
          href="#consulta-evento"
          className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-light px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#1D2923] transition-colors hover:bg-white"
        >
          Cuéntanos tu plan
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </a>
      </EditorialPageHero>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <section className="mb-12 grid gap-4 md:grid-cols-3" aria-label="Cómo acompañamos tu evento">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-border bg-white p-5 dark:border-border-dark dark:bg-surface-dark-alt sm:p-7"
            >
              <div className="mb-7 flex items-center justify-between">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                <span className="font-serif text-lg text-caption dark:text-caption-dark">0{index + 1}</span>
              </div>
              <h2 className="font-serif text-2xl text-heading dark:text-heading-dark">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-subtle dark:text-subtle-dark">{description}</p>
            </article>
          ))}
        </section>

        <section
          id="consulta-evento"
          className="grid overflow-hidden rounded-[1.75rem] border border-border bg-white dark:border-border-dark dark:bg-surface-dark-alt lg:grid-cols-[0.8fr_1.2fr]"
          aria-labelledby="event-form-heading"
        >
          <aside className="bg-[#1D2923] p-6 text-white sm:p-9 lg:p-10">
            <p className="section-eyebrow text-brand-light">
              Diseñemos juntos
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Un espacio que se recuerde.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/75">
              Déjanos conocer el tipo de evento, el lugar y la atmósfera que buscas. Con esa base prepararemos una conversación a tu medida.
            </p>
            <div className="mt-8 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                Para empezar, cuéntanos
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                {['Fecha y lugar', 'Tipo de celebración', 'La idea que tienes en mente'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-light" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="p-5 sm:p-8 lg:p-10">
            <header className="mb-7">
              <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
                Solicitud de evento
              </p>
              <h2 id="event-form-heading" className="font-serif text-3xl font-normal leading-tight text-heading dark:text-heading-dark">
                ¿Qué estás planeando?
              </h2>
              <p className="mt-3 text-sm leading-6 text-subtle dark:text-subtle-dark">
                Al enviar, se abrirá WhatsApp con los detalles para que puedas revisarlos.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="event-name" className={labelClassName}>Nombre de contacto *</label>
                  <input
                    id="event-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    className={inputClassName}
                    placeholder="Tu nombre o empresa"
                  />
                </div>
                <div>
                  <label htmlFor="event-phone" className={labelClassName}>WhatsApp de contacto *</label>
                  <input
                    id="event-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={formData.phone}
                    onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                    className={inputClassName}
                    placeholder="+57 300 000 0000"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="event-date" className={labelClassName}>Fecha del evento *</label>
                  <input
                    id="event-date"
                    name="eventDate"
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(event) => setFormData({ ...formData, eventDate: event.target.value })}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor="event-venue" className={labelClassName}>Lugar o ciudad</label>
                  <input
                    id="event-venue"
                    name="venueLocation"
                    type="text"
                    value={formData.venueLocation}
                    onChange={(event) => setFormData({ ...formData, venueLocation: event.target.value })}
                    className={inputClassName}
                    placeholder="Salón, hotel o dirección"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="event-type" className={labelClassName}>Tipo de evento</label>
                <select
                  id="event-type"
                  name="eventType"
                  value={formData.eventType}
                  onChange={(event) => setFormData({ ...formData, eventType: event.target.value })}
                  className={inputClassName}
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Gala corporativa">Gala corporativa</option>
                  <option value="Lanzamiento de producto">Lanzamiento de producto</option>
                  <option value="Fiesta privada">Fiesta privada</option>
                  <option value="Evento social">Evento social</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="event-notes" className={labelClassName}>¿Qué te gustaría crear?</label>
                <textarea
                  id="event-notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(event) => setFormData({ ...formData, notes: event.target.value })}
                  className={`${inputClassName} min-h-32 resize-y`}
                  placeholder="Cuéntanos sobre tu concepto, colores o necesidades..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-heading px-6 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-brand focus-visible:outline-offset-4 dark:bg-heading-dark dark:text-heading dark:hover:bg-brand dark:hover:text-white"
              >
                Solicitar una consulta
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
