# EduQuest Kids website

EduQuest Kids is an English and Filipino learning app for children ages 3–5. This repository contains its public website, built with Next.js 16 (App Router), React 19, and TypeScript.

Families can preview seven subjects and the Number Quiz, explore the parent dashboard, and download the Android APK from Google Drive. The site uses screenshots from the mobile app with sample progress.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```bash
npm ci
npm run dev
```

Open [English](http://localhost:3000/en) or [Filipino](http://localhost:3000/fil). The root URL redirects to `/en`.

## Check and preview changes

```bash
npm run lint
npm run build
npm start
```

Run lint separately from the production build. The preview server uses port 3000 by default, so stop the development server first.

## Update the website

Keep English and Filipino copy together in the component that renders it. Check both routes after changing text or screenshots.

| What to change | Where to edit |
| --- | --- |
| Landing page, FAQs, and store badges | `app/[locale]/page.tsx` |
| Language switcher and Google Drive APK link | `app/navigation.tsx` |
| Subject and quiz previews | `app/modules.tsx` |
| Parent dashboard tabs | `app/parent-preview.tsx` |
| Site styles and responsive layouts | `app/globals.css` |
| Page titles, descriptions, and analytics | `app/[locale]/layout.tsx` |

Use matching filenames in `public/screenshots/` for English and `public/screenshots/fil/` for Filipino. See the [asset guide](public/README.md) for screenshot dimensions, logos, and subject illustrations.

## Deployment

- Set `NEXT_PUBLIC_GA_ID` to the Google Analytics measurement ID before building. For local development, use `.env.local`. The layout also passes a hardcoded Google Tag Manager ID to a second Google Analytics component, so changing the environment variable affects only the first component.
- If the production domain changes, update `metadataBase` in `app/[locale]/layout.tsx` and the URLs in `app/sitemap.ts` and `app/robots.ts`.
