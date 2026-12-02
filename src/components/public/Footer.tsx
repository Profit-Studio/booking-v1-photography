import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** A light, quiet footer: the studio name, how to reach it, and the studio sign-in. */
export function Footer() {
  const { name, phone, email, address } = useBusinessIdentity()
  const year = new Date().getFullYear()
  const studio = name || SITE.fallbackName

  return (
    <footer className="border-t border-line bg-page">
      <div className="wrap grid grid-cols-1 gap-8 py-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-7 w-7 shrink-0" />
            <p className="font-display text-[22px] text-ink">{studio}</p>
          </div>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-muted">
            Request a session online at any time. Every request stays pending until the studio confirms it.
          </p>
        </div>
        <ul className="space-y-1 text-[15px] md:col-span-6 md:text-right">
          {phone && (
            <li>
              <a href={telHref(phone)} className="tnum inline-flex min-h-[32px] items-center text-ink hover:underline">
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li>
              <a href={`mailto:${email}`} className="inline-flex min-h-[32px] items-center break-all text-ink hover:underline">
                {email}
              </a>
            </li>
          )}
          {address && <li className="text-ink-muted">{address}</li>}
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-1 py-4 text-[14px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="uppercase tracking-[0.14em] text-[12px]">
            © {year} {studio}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center text-ink-muted underline-offset-4 hover:text-ink hover:underline">
            Studio sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
