import { useState } from 'react';
import { Calendar, Check, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { OCCASIONS_IMAGE } from '../data/products';
import { WeddingInquiry } from '../types';
import { EditorialPageHero } from './EditorialPageHero';

const WHATSAPP_NUMBER = '573115113891';
const inputClassName =
  'min-h-12 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base leading-6 text-heading placeholder:text-caption focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:border-border-input-dark dark:bg-surface-dark-muted dark:text-body-dark dark:placeholder:text-caption-dark sm:text-sm';
const labelClassName =
  'mb-2 block text-xs font-semibold tracking-wide text-heading dark:text-heading-dark';

const floralServices = [
  'Ramo de Novia',
  'Flores de Dama de Honor',
  'Botonaduras',
  'Arco de Ceremonia',
  'Centros de Mesa',
  'Otro',
];

export const WeddingsPage: React.FC = () => {
  const [formData, setFormData] = useState<WeddingInquiry>({
    name: '',
    phone: '',
    eventDate: '',
    venueLocation: '',
    guestCount: 100,
    floralServicesNeeded: ['Ramo de Novia', 'Centros de Mesa'],
    colorPalette: 'Rosa pálido, nude y rosa empolvado',
    notes: '',
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const lines = [
      'Hola, me gustaría solicitar una consulta de boda.',
      '',
      `*Nombre:* ${formData.name}`,
      `*Teléfono:* ${formData.phone}`,
      `*Invitados:* ${formData.guestCount}`,
    ];
    if (formData.eventDate) lines.push(`*Fecha:* ${formData.eventDate}`);
    if (formData.venueLocation) lines.push(`*Ubicación:* ${formData.venueLocation}`);
    if (formData.floralServicesNeeded.length > 0) {
      lines.push(`*Servicios:* ${formData.floralServicesNeeded.join(', ')}`);
    }
    if (formData.colorPalette) lines.push(`*Paleta de color:* ${formData.colorPalette}`);
    if (formData.notes) lines.push(`*Notas:* ${formData.notes}`);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const toggleService = (service: string) => {
    setFormData((previous) => {
      const selected = previous.floralServicesNeeded.includes(service);
      return {
        ...previous,
        floralServicesNeeded: selected
          ? previous.floralServicesNeeded.filter((item) => item !== service)
          : [...previous.floralServicesNeeded, service],
      };
    });
  };

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300 dark:bg-surface-dark">
      <EditorialPageHero
        eyebrow="Diseño floral para el día de tu historia"
        title="Celebra en flor."
        description="Desde una ceremonia íntima hasta una gran celebración, diseñamos piezas florales que se sienten tan personales como el momento."
        image={OCCASIONS_IMAGE}
        backLink={{ to: '/services', label: 'Todos los servicios' }}
      >
        <a
          href="#consulta-boda"
          className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-light px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#1D2923] transition-colors hover:bg-white"
        >
          Empezar a planear
          <Calendar className="h-4 w-4" aria-hidden="true" />
        </a>
      </EditorialPageHero>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <section
            id="consulta-boda"
            className="rounded-[1.75rem] border border-border bg-white p-5 dark:border-border-dark dark:bg-surface-dark-alt sm:p-8 lg:p-10"
            aria-labelledby="wedding-form-heading"
          >
            <header className="mb-8">
              <p className="section-eyebrow mb-3 text-brand dark:text-brand-light">
                Cuéntanos tu idea
              </p>
              <h2 id="wedding-form-heading" className="font-serif text-3xl font-normal leading-tight text-heading dark:text-heading-dark sm:text-4xl">
                Empecemos por imaginarlo.
              </h2>
              <p className="mt-3 text-sm leading-6 text-subtle dark:text-subtle-dark">
                Comparte los detalles que ya tienes. Al enviar, se abrirá WhatsApp con tu solicitud lista para revisar.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="wedding-name" className={labelClassName}>Nombre completo *</label>
                  <input
                    id="wedding-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    className={inputClassName}
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="wedding-phone" className={labelClassName}>WhatsApp de contacto *</label>
                  <input
                    id="wedding-phone"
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

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label htmlFor="wedding-date" className={labelClassName}>Fecha del evento *</label>
                  <input
                    id="wedding-date"
                    name="eventDate"
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(event) => setFormData({ ...formData, eventDate: event.target.value })}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor="wedding-venue" className={labelClassName}>Lugar o ciudad</label>
                  <input
                    id="wedding-venue"
                    name="venueLocation"
                    type="text"
                    value={formData.venueLocation}
                    onChange={(event) => setFormData({ ...formData, venueLocation: event.target.value })}
                    className={inputClassName}
                    placeholder="Ciudad o lugar"
                  />
                </div>
                <div>
                  <label htmlFor="wedding-guests" className={labelClassName}>Número de invitados</label>
                  <input
                    id="wedding-guests"
                    name="guestCount"
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={formData.guestCount}
                    onChange={(event) => setFormData({ ...formData, guestCount: Number(event.target.value) })}
                    className={inputClassName}
                  />
                </div>
              </div>

              <fieldset>
                <legend className={`${labelClassName} mb-3`}>¿Qué flores necesitas?</legend>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {floralServices.map((service) => {
                    const inputId = `wedding-service-${service.toLowerCase().replace(/\s+/g, '-')}`;
                    return (
                      <label
                        key={service}
                        htmlFor={inputId}
                        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border px-3 text-sm text-subtle transition-colors hover:border-brand dark:border-border-dark dark:text-subtle-dark dark:hover:border-brand-light"
                      >
                        <input
                          id={inputId}
                          name="floralServicesNeeded"
                          type="checkbox"
                          value={service}
                          checked={formData.floralServicesNeeded.includes(service)}
                          onChange={() => toggleService(service)}
                          className="h-4 w-4 accent-brand"
                        />
                        <span>{service}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="wedding-colors" className={labelClassName}>Colores o estilo que imaginas</label>
                <input
                  id="wedding-colors"
                  name="colorPalette"
                  type="text"
                  value={formData.colorPalette}
                  onChange={(event) => setFormData({ ...formData, colorPalette: event.target.value })}
                  className={inputClassName}
                  placeholder="Tonos, referencias o ambiente"
                />
              </div>

              <div>
                <label htmlFor="wedding-notes" className={labelClassName}>Cuéntanos un poco más</label>
                <textarea
                  id="wedding-notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(event) => setFormData({ ...formData, notes: event.target.value })}
                  className={`${inputClassName} min-h-32 resize-y`}
                  placeholder="Referencias, ideas o detalles importantes..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-heading px-6 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-brand focus-visible:outline-offset-4 dark:bg-heading-dark dark:text-heading dark:hover:bg-brand dark:hover:text-white"
              >
                Solicitar una consulta
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </section>

          <aside className="space-y-4 lg:sticky lg:top-32">
            <div className="rounded-[1.75rem] bg-[#1D2923] p-6 text-white sm:p-8">
              <Sparkles className="mb-8 h-6 w-6 text-brand-light" aria-hidden="true" />
              <p className="section-eyebrow text-brand-light">
                Una celebración, a tu manera
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight">
                Un detalle pensado para cada instante.
              </h2>
              <ul className="mt-7 space-y-4 text-sm text-white/80">
                {[
                  'Alineamos el diseño con tu espacio y paleta.',
                  'Combinamos arreglos y piezas de ceremonia.',
                  'Te acompañamos para coordinar cada detalle floral.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 dark:border-border-dark dark:bg-surface-dark-alt">
              <Users className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <p className="text-sm leading-6 text-subtle dark:text-subtle-dark">
                ¿Todavía no tienes todos los detalles? No pasa nada; podemos empezar con una idea y definir el resto juntos.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
