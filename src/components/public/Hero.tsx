import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { hero } from '@/data/images'
import { SITE } from '@/config'
import { FadeImage } from './FadeImage'

/**
 * One photograph, edge to edge and tall. The studio name and "Book your session" sit in
 * the calm evening sky at the top; a soft gallery-white wash under them (only there) keeps
 * the graphite type well above 4.5:1 wherever branches reach into the sky. On phones the
 * photo is drawn taller than its frame, so the child stays below the words.
 */
export function Hero() {
  const { setup } = useBusiness()
  const { name } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const title = name || SITE.fallbackName

  return (
    <section id="top" aria-labelledby="hero-title" className="relative scroll-mt-24">
      <div className="relative h-[min(84svh,700px)] min-h-[520px] overflow-hidden bg-band sm:h-[clamp(560px,calc(100svh-72px),900px)]">
        <FadeImage
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="(min-width: 640px) 100vw, 1400px"
          alt={hero.alt}
          width={1600}
          height={1067}
          fetchPriority="high"
          className="photo absolute left-0 top-0 h-[132%] w-full object-[58%_50%] sm:h-full sm:object-[50%_62%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-[#FAFAF8]/90 via-[#FAFAF8]/60 to-transparent sm:h-[58%] sm:from-[#FAFAF8]/80 sm:via-[#FAFAF8]/40"
        />
        {/* On wider screens the words sit on the left, so the wash also leans left, behind them only. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-[60%] bg-gradient-to-r from-[#FAFAF8]/55 via-[#FAFAF8]/25 to-transparent sm:block"
        />
        <div className="wrap relative pt-10 sm:pt-16 lg:pt-20">
          <div className="max-w-[34rem]">
            <p className="eyebrow text-ink">Photography studio</p>
            <h1
              id="hero-title"
              className={`mt-4 text-[38px] leading-[1.08] sm:text-[52px] lg:text-[60px] ${setup === 'loading' && !name ? 'invisible' : ''}`}
            >
              {title}
            </h1>
            <p className="mt-4 max-w-[28rem] text-[16px] leading-relaxed text-ink sm:text-[18px]">
              Photographs of the people and the work you care about. Choose a session and
              request a time that suits you.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={() => requestBooking({})} className="btn-primary h-[52px] px-7 text-[16px]">
                Book your session
              </button>
              <a href="#services" className="link-line">
                See the sessions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
