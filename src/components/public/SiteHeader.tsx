import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Sessions' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Hours & contact' },
]

/** A thin, quiet bar above the photograph: the studio name, three links and one action. */
export function SiteHeader() {
  const { setup } = useBusiness()
  const { name } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`sticky top-0 z-30 bg-page transition-shadow duration-200 ${scrolled ? 'shadow-[0_1px_0_#E1DFD9]' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="line-clamp-2 font-display text-[18px] leading-tight text-ink sm:truncate sm:text-[20px]">
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-[3px] px-3.5 py-2 text-[15px] text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-4">
            Book your session
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          <a href="#book" className="btn-primary hidden px-4 sm:inline-flex">
            Book
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center border-b border-line px-1 font-display text-[19px] text-ink last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Book your session
          </a>
        </nav>
      </div>
    </header>
  )
}
