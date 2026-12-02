/**
 * Every photo on the site, in one place. Replace a file in public/images (or point
 * a value at another URL) to change it everywhere — your own work belongs here.
 *
 * All photos: Unsplash License (free for commercial use, no permission needed).
 * Credits are listed in README.md → "Photography". The people in them are
 * photographed subjects, not the studio's team.
 */
export interface Photo {
  src: string
  alt: string
}

export const hero = {
  src: '/images/hero-meadow-1600.webp',
  srcSet: '/images/hero-meadow-900.webp 900w, /images/hero-meadow-1600.webp 1600w',
  alt: 'A small girl in a pink sweater walking toward the camera through tall golden grass at sunset',
}

const SESSION_PHOTOS = {
  portrait: { src: '/images/session-portrait.webp', alt: 'A close portrait of a young man in warm light, with leaf shadows across his face' },
  family: { src: '/images/session-family.webp', alt: 'Parents sitting in tall grass at golden hour, holding their smiling baby' },
  couples: { src: '/images/session-couples.webp', alt: 'A couple standing hand in hand on an open hillside under a pale evening sky' },
  brand: { src: '/images/session-brand.webp', alt: 'A smiling potter in an apron in his workshop, shelves of handmade pieces behind him' },
  event: { src: '/images/session-event.webp', alt: 'Small paper envelopes and wine glasses set along a wooden table by a window, ready for a celebration' },
  studio: { src: '/images/session-studio.webp', alt: 'A simple studio set with a rattan chair, a wooden screen and soft white fabric' },
} satisfies Record<string, Photo>

type SessionKind = keyof typeof SESSION_PHOTOS

/** The order matters: the first match wins. */
const KEYWORDS: Array<[RegExp, SessionKind]> = [
  [/mini|studio|quick|express|headshot/i, 'studio'],
  [/brand|business|product|commercial|creator|entrepreneur/i, 'brand'],
  [/event|consult|plan|party|launch|celebrat/i, 'event'],
  [/couple|engage|anniversar|wedding|elopement|proposal/i, 'couples'],
  [/family|child|kid|newborn|baby|maternity|sibling/i, 'family'],
  [/portrait|individual|personal|senior|graduat/i, 'portrait'],
]

/** One sample photo for any session the owner adds, matched by its name (a portrait when nothing matches). */
export function photoForSession(name: string): Photo {
  const hit = KEYWORDS.find(([re]) => re.test(name))
  return SESSION_PHOTOS[hit ? hit[1] : 'portrait']
}

/** The gallery band: exactly six photos in one 4:5 crop, with short captions. */
export const gallery: Array<Photo & { caption: string }> = [
  {
    src: '/images/gallery-walk.webp',
    alt: 'An expecting couple walking through a sunlit pasture beside a tall pine',
    caption: 'An evening walk before the baby arrives',
  },
  {
    src: '/images/gallery-golden.webp',
    alt: 'A couple standing forehead to forehead in warm low sunlight',
    caption: 'Engagement, last light',
  },
  {
    src: '/images/gallery-wall.webp',
    alt: 'A bride and groom holding hands in front of a peach-coloured wall with dark shutters',
    caption: 'Wedding day, a quiet side street',
  },
  {
    src: '/images/gallery-embrace.webp',
    alt: 'A mother kissing her toddler’s forehead under backlit trees',
    caption: 'Mother and son, late afternoon',
  },
  {
    src: '/images/gallery-grass.webp',
    alt: 'A woman in a brown knit dress standing in tall grass as the sun sets behind her',
    caption: 'Portrait in the tall grass',
  },
  {
    src: '/images/gallery-dance.webp',
    alt: 'A newly married couple dancing in silhouette against a golden sunset sky',
    caption: 'First dance in the field',
  },
]

/**
 * The photographs that ship with this template are SAMPLES (Unsplash License; credits in README.md),
 * not the studio's own work. While this is true, the gallery says so in a quiet caption.
 * Replace the files with your own photographs, then set it to false.
 */
export const SAMPLE_PHOTOS = true
