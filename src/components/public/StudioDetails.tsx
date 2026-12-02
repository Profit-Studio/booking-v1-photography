import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'

/**
 * Contact details and opening hours, set beside the booking form (below it on phones).
 * Everything here comes from business_settings and business_hours.
 */
export function StudioDetails() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <div id="location" aria-labelledby="location-title" role="region" className="scroll-mt-24 bg-band p-6 sm:p-8">
      <h2 id="location-title" className="text-[24px]">
        Hours &amp; contact
      </h2>

      <h3 className="eyebrow mt-7">Get in touch</h3>
      {loading ? (
        <div className="mt-3 space-y-2.5" aria-hidden="true">
          <div className="skeleton h-5 w-48" />
          <div className="skeleton h-5 w-56" />
        </div>
      ) : !address && !phone && !email ? (
        <p className="mt-3 text-[15px] text-ink-muted">Contact details will be published soon.</p>
      ) : (
        <ul className="mt-3 space-y-2 text-[16px]">
          {phone && (
            <li>
              <a href={telHref(phone)} className="tnum inline-flex min-h-[32px] items-center text-ink underline-offset-4 hover:underline">
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li className="min-w-0">
              <a href={`mailto:${email}`} className="inline-flex min-h-[32px] items-center break-all text-ink underline-offset-4 hover:underline">
                {email}
              </a>
            </li>
          )}
          {address && (
            <li>
              <p className="text-ink">{address}</p>
              <a
                href={mapsHref(address)}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex min-h-[32px] items-center text-[15px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-[5px] hover:decoration-primary"
              >
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      )}

      <h3 className="eyebrow mt-8">Opening hours</h3>
      {loading ? (
        <div className="mt-3 space-y-2.5" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="skeleton h-5 w-full" />
          ))}
        </div>
      ) : hours.length === 0 ? (
        <p className="mt-3 text-[15px] text-ink-muted">Opening hours will be published soon.</p>
      ) : (
        <table className="mt-2 w-full text-[15px]">
          <caption className="sr-only">Opening hours, Monday to Sunday</caption>
          <tbody>
            {WEEK_ORDER.map((dow) => {
              const h = hours.find((x) => x.weekday === dow)
              const open = h?.is_open && h.start_time && h.end_time
              const today = dow === todayDow
              return (
                <tr key={dow} className="border-b border-ink/10 last:border-0">
                  <th scope="row" className={`py-2 pr-3 text-left ${today ? 'font-semibold text-ink' : 'font-normal text-ink'}`}>
                    {WEEKDAYS[dow]}
                    {today && <span className="ml-2 text-[12px] font-medium uppercase tracking-[0.14em] text-accent-ink">Today</span>}
                  </th>
                  <td className={`tnum py-2 text-right ${open ? 'text-ink' : 'text-ink-muted'} ${today ? 'font-semibold' : ''}`}>
                    {open ? `${formatDbTime(h!.start_time)} – ${formatDbTime(h!.end_time)}` : 'Closed'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
