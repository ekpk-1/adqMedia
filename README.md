# ADQ Media

The website for ADQ Media, an automotive photo and film studio in Melbourne.

## About

A portfolio of creative and commercial car projects, with an info page and a contact form. Projects, clients and site settings are edited in Sanity. The Studio is part of the site, at `/studio`.

## Features

- Project index as a grid or a carousel, with creative and commercial filters
- Project pages with layout and scroll views
- Full-screen video player
- Contact form that emails the enquiry and a confirmation
- Draft preview from the Studio
- Dark theme

## Technologies used

- **Next.js 16** (App Router) and **React 19**
- **Sanity**, through `next-sanity` - content and Studio
- **Tailwind CSS 4** - styling
- **Motion** - animations
- **Lenis** - smooth scrolling
- **Resend** - contact form email
- **Vercel** - hosting, and Vercel Firewall for the contact form's rate limit
- **Vitest** and **ESLint** - tests and linting

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site runs without any environment variables. It uses the content files in `src/content` until Sanity is set up and has a published project.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the tests |
| `npm run media:manifest` | Update media dimensions and durations |
| `npm run media:previews` | Encode the small preview videos (needs `ffmpeg`) |
| `npm run content:migrate` | Copy the content files into Sanity. **This writes to the dataset.** |

Read [MEDIA.md](MEDIA.md) before adding or replacing videos.

## Environment variables

| Variable | Used for |
| --- | --- |
| `RESEND_API_KEY` | Sending contact form email |
| `CONTACT_TO_EMAIL` | Address that receives enquiries |
| `CONTACT_FROM_EMAIL` | Sender of enquiry and confirmation emails |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset |
| `SANITY_API_READ_TOKEN` | Draft preview. A viewer token is enough |
| `SANITY_API_WRITE_TOKEN` | The migration script. Also used for preview if the read token is empty |
| `SANITY_REVALIDATE_SECRET` | Checking requests to `/api/revalidate` |

Without the three contact variables, enquiries are logged in development and rejected with an error in production.

## Studio

Open `/studio` and sign in with a Sanity account that has access to the project.

Every domain that serves `/studio`, including `https://www.adqmedia.au`, must be listed in the Sanity project's CORS origins with **Allow credentials** turned on. Otherwise the Studio can't sign in. For local work, add `http://localhost:3000` too.

## Deployment

The site is hosted on Vercel. Set the environment variables above in the Vercel project.

- **Content updates:** pages are cached. Point a Sanity webhook at `POST /api/revalidate`, and send `SANITY_REVALIDATE_SECRET` in the `x-sanity-secret` header, so published changes appear.
- **Contact form limit:** the form uses a Vercel Firewall rate limit rule with the ID `contact-enquiry`. Without it, the limit is kept in memory on each server instance.

---

Visit us at [adqmedia.au](https://adqmedia.au)
