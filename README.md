# Photography Booking Website

A quiet, gallery-like photography studio website with real online booking and a secure studio dashboard.
React + TypeScript + Vite, with Supabase for the database and sign-in.

- **For clients:** one full-width photograph with the studio name, every session as a large photo
  row with its length and price, a short "about the studio" and a gallery band of six photographs,
  hours and contact details beside the booking form, and a three-step booking form (session → date
  and time → details). Requests are saved as **pending** until the studio confirms them.
- **For the studio:** an overview, appointments (confirm, complete, cancel, reschedule), services,
  business hours, blocked dates and business settings (**Business name**, phone, email, address,
  time zone), all stored in the `business_settings` table.

The step-by-step guide for this template is
[Build a Photography Booking Website with Claude Code](https://profitstudio.app/video/photography-booking-website-claude-code).

## 1. Set up Supabase

1. Create a Supabase project.
2. Create your admin user in **Authentication → Users** (email and password), and copy its **User ID**.
3. Open the **SQL Editor** and run the guide's **Full Setup SQL** for Photography, with your
   User ID in place of `PASTE_YOUR_AUTH_USER_ID_HERE`. It creates the tables, the starter services
   and hours, the security rules and the booking rules.
4. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**.

Run the Full Setup SQL on a **new, empty** project only.

## 2. Run it on your computer

```bash
cp .env.example .env.local   # then paste your two values
npm install
npm run dev
```

`.env.local` needs exactly two values from **Supabase → Connect**:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_publishable_key
```

Use the **publishable** (or legacy anon) key. Never put a secret or `service_role` key in this
project: everything in a Vite build is public.

The website is at `/`. The dashboard sign-in is at `/admin`.

## 3. Deploy on Hostinger

1. Push this project to a GitHub repository.
2. In hPanel: **Websites → Create site → Web App → Import Git repository**, and choose the repository.
3. Make sure the **Framework preset** is **Vite** (build `npm run build`, output `dist`).
4. Add the two environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) and deploy.
   If you change them later, redeploy: Vite reads them at build time.
5. Open your live site, send a test request, and check that it appears in `/admin`.

`public/.htaccess` is included, so `/admin` and other pages still load after a refresh on
Apache/LiteSpeed hosting.

## How booking works

The database is the source of truth; the website follows the same rules.

- Visitors can **send** a request but never **read** bookings. Busy times come from the
  `get_booked_slots` function, which returns dates and times only.
- The database checks every request: opening hours, blocked dates, the minimum notice (on the
  business's clock, `business_settings.time_zone`), simple abuse limits, and **no overlapping
  bookings**. A request is always stored as `pending`; only the studio confirms it.
- If two people choose the same time at once, the second sees "That time was just booked" and
  picks another time, without losing what they typed.
- Dates and times are shown exactly as stored, in the business's time zone.

## Customize

| What | Where |
| --- | --- |
| Business name, phone, email, address, time zone, slot interval, notice | Dashboard → **Business settings** |
| Services, prices, lengths | Dashboard → **Services** |
| Opening hours and closed days | Dashboard → **Business hours** and **Blocked dates** |
| Photos (hero, one per session type, the six gallery photos) | `public/images` and `src/data/images.ts` |
| Colors and fonts | `tailwind.config.js` and `index.html` |
| Currency, locale, how many days can be booked | `src/config.ts` |
| Page copy | `src/components/public/*` |

Keep the copy honest: don't add reviews, ratings, awards, credentials or statistics you can't
back up. Replace the sample photographs with your own work before you launch: visitors will read
the gallery as yours. Until you do, the gallery shows a small "Sample photographs" caption; once your own
photos are in `public/images`, set `SAMPLE_PHOTOS` to `false` in `src/data/images.ts`.

## Privacy

The booking form collects a name, an email address, a phone number and an optional message. Keep
it that way: collect only what you need to plan a session, and say in your own privacy notice how
you use and keep client details. If you publish client photographs, get their permission first.

## Troubleshooting

**"Online booking isn't set up yet."** The Full Setup SQL hasn't been run in this Supabase project
yet, the two environment variables point to another project, or the business time zone isn't valid.
Check the values first, then the SQL, then **Business settings → Time zone**.

**"Online booking needs a database update."** This project was created with an earlier version of
the setup SQL. The Full Setup SQL is for a new, empty project; on an existing project it stops at
the first table that already exists.
- A site that isn't live yet: create a new Supabase project, run the latest Full Setup SQL, and
  update the two environment variables.
- A live site with real bookings: don't delete anything; contact Profit Studio support at
  https://profitstudio.app/support for help updating the existing database.

**"You are signed in, but you are not authorized as an admin."** Your user's id isn't in the
`admin_users` table. Add it in the SQL Editor:
`insert into admin_users (user_id) values ('your-user-id');`

**"This website isn't connected to its database yet."** The production build has no Supabase
values. Add both environment variables in your hosting settings and redeploy.

## Photography

All sample photos are used under the [Unsplash License](https://unsplash.com/license) (free for
commercial use). Thank you to the photographers:

- Hero: [Patty Brito](https://unsplash.com/photos/girl-in-pink-long-sleeve-shirt-standing-on-brown-grass-field-during-daytime-CSqFo8t3jG8)
- Portrait sessions (and any session no keyword matches): [Aiony Haust](https://unsplash.com/photos/man-wearing-gray-sweater-ddxdqm_9j_c)
- Family sessions: [Omar Lopez](https://unsplash.com/photos/man-and-woman-sitting-on-grass-field-during-daytime-hiqLAaOJqW8)
- Couples sessions: [Micah & Sammie Chaffin](https://unsplash.com/photos/a-man-and-a-woman-standing-in-a-field-oUQJLahheWE)
- Brand sessions: [Vitaly Gariev](https://unsplash.com/photos/a-smiling-older-potter-in-his-workshop-4YEgHofuV-Y)
- Event consultations: [Alexander Mass](https://unsplash.com/photos/envelopes-on-wooden-table-with-flowers-I0IGdeSPpOw)
- Studio mini sessions: [Fairuz Naufal Zaki](https://unsplash.com/photos/a-wooden-chair-sitting-on-top-of-a-white-rug-dUkhlp65b-k)
- Gallery: [Alexander Mass](https://unsplash.com/photos/pregnant-couple-walking-in-a-grassy-field-at-sunset-AnD7GhRJXCc),
  [Elisa Photography](https://unsplash.com/photos/a-man-and-a-woman-embracing-in-a-field-n-lPnbywOBQ),
  [Alexander Mass](https://unsplash.com/photos/bride-and-groom-wedding-portrait-Q_1uqWx5ASs),
  [Helena Lopes](https://unsplash.com/photos/woman-carrying-baby-during-daytime-G_XEVKf3eTU),
  [Alexander Mass](https://unsplash.com/photos/woman-in-a-dress-in-a-field-at-sunset-H3bO31t7ixI),
  [Jacob Diehl](https://unsplash.com/photos/a-bride-and-groom-dancing-in-a-field-at-sunset-QdpYkcQ72ms)

The people in the photos are not clients or staff of any studio using this template, and the
photos are not the work of any studio using it.
