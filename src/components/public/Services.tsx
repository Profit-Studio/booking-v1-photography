import { ArrowRight } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { photoForSession } from '@/data/images'
import { formatDuration, formatPrice } from '@/lib/time'
import { FadeImage } from './FadeImage'

/**
 * Sessions as large alternating rows: one sample photograph on one side, the session on
 * the other (photo left, then right, on desktop; photo first on phones). Names,
 * descriptions, lengths and prices all come from the services table.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20">
      <div className="wrap py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-4 border-b border-line pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="eyebrow">Sessions</p>
            <h2 id="services-title" className="mt-3 text-[32px] sm:text-[40px]">
              Choose your session
            </h2>
          </div>
          <p className="max-w-[30rem] text-[16px] leading-relaxed text-ink-muted md:col-span-6 md:justify-self-end">
            Every session shows its length and price before you book. Your request stays pending until the studio
            confirms it.
          </p>
        </div>

        {setup === 'loading' ? (
          <ul className="mt-12 space-y-16" aria-label="Loading sessions">
            {Array.from({ length: 3 }, (_, i) => (
              <li key={i} className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-12">
                <div className="skeleton aspect-[5/4] md:col-span-7" />
                <div className="space-y-3 md:col-span-5">
                  <div className="skeleton h-8 w-2/3" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-4/5" />
                </div>
              </li>
            ))}
          </ul>
        ) : setup !== 'ready' && !services.length ? (
          <p className="mt-12 bg-band px-6 py-5 text-ink-muted">
            Our sessions will be listed here soon. In the meantime, please get in touch to book.
          </p>
        ) : services.length === 0 ? (
          <p className="mt-12 bg-band px-6 py-5 text-ink-muted">
            No sessions are open for online booking right now. Please get in touch and we’ll help you plan one.
          </p>
        ) : (
          <ol className="mt-14 space-y-20 sm:mt-16 lg:space-y-28">
            {services.map((s, i) => {
              const photo = photoForSession(s.name)
              const price = formatPrice(s.price)
              const flip = i % 2 === 1
              return (
                <li key={s.id} className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-center md:gap-12 lg:gap-16">
                  <figure className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
                    {/* Not lazy: lazy images in the lower rows can miss a fast scroll to booking. */}
                    <FadeImage
                      src={photo.src}
                      alt={photo.alt}
                      width={840}
                      height={672}
                      decoding="async"
                      className="photo aspect-[5/4] w-full"
                    />
                  </figure>
                  <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                    <p className="tnum text-[13px] font-medium tracking-[0.18em] text-accent-ink" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 text-[28px] leading-tight sm:text-[34px]">{s.name}</h3>
                    {s.description && (
                      <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-ink-muted">{s.description}</p>
                    )}
                    <dl className="mt-6 flex gap-10 border-t border-line pt-5">
                      <div>
                        <dt className="eyebrow">Length</dt>
                        <dd className="tnum mt-1.5 text-[19px] text-ink">{formatDuration(s.duration_minutes)}</dd>
                      </div>
                      {price && (
                        <div>
                          <dt className="eyebrow">Price</dt>
                          <dd className="tnum mt-1.5 text-[19px] text-ink">{price}</dd>
                        </div>
                      )}
                    </dl>
                    <button
                      type="button"
                      onClick={() => requestBooking({ serviceId: s.id })}
                      className="btn-secondary mt-7 h-[48px] max-w-full px-5 text-left"
                      aria-label={`Book ${s.name}`}
                    >
                      <span className="min-w-0">Book {s.name}</span>
                      <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
