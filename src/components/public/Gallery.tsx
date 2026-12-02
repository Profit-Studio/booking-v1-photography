import { gallery, SAMPLE_PHOTOS } from '@/data/images'
import { FadeImage } from './FadeImage'

const STEPS = [
  {
    title: 'We plan it together',
    body: 'Before the day, we talk through the place, the light, what to wear and the moments that matter to you.',
  },
  {
    title: 'An unhurried session',
    body: 'The session follows the plan you agreed together. Ask for a pause whenever you need one.',
  },
  {
    title: 'Your photographs',
    body: 'After the session, the studio explains how and when you receive your photographs.',
  },
]

/**
 * About the studio, then one gallery band of exactly six photographs in a single 4:5 crop
 * (three by two on desktop, two by three on phones) with small muted captions.
 * No carousel and no lightbox: the photographs are simply there to look at.
 */
export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20 bg-band">
      <div className="wrap py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">About the studio</p>
            <h2 id="gallery-title" className="mt-3 text-[32px] sm:text-[40px]">
              Quiet sessions, honest pictures
            </h2>
            <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-ink-muted">
              We photograph people as they are, with the people and the work they love. Every session is planned with
              you first, so you know what to expect on the day.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:col-span-7 lg:pt-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-ink/20 pt-4">
                <span className="tnum text-[13px] font-medium tracking-[0.18em] text-accent-ink" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[21px]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-20 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3" aria-label="Gallery">
          {gallery.map((g) => (
            <li key={g.src}>
              <figure>
                <FadeImage
                  src={g.src}
                  alt={g.alt}
                  width={480}
                  height={600}
                  decoding="async"
                  className="photo aspect-[4/5] w-full"
                />
                <figcaption className="caption mt-2.5">{g.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {SAMPLE_PHOTOS && (
          <p className="caption mt-8">Sample photographs, shown until the studio adds its own work.</p>
        )}
      </div>
    </section>
  )
}
