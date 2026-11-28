# joshevensen.com

Personal portfolio site for Josh Evensen, built with Next.js 13 (Pages Router), React, TypeScript and Tailwind CSS.

## What's on the site

- **Home page** (`src/pages/index.tsx`): intro, project cards (Bad Frog Yarn Co, Novelize, Forefront CRM) and a contact form.
- **Contact API** (`src/pages/api/contact.ts`): sends contact form submissions by email via [Postmark](https://postmarkapp.com/).

### Not currently routed

These live outside `src/pages/`, so Next.js does not serve them:

- `src/articles/`: blog list and article pages, reading Markdown from `src/data/articles/`.
- `src/how-to-plan-software/`: a standalone page.

Move them back under `src/pages/` to publish them.

## Project structure

```
src/
  pages/       Routed pages and API routes
  components/  Site-specific components
  library/     Generic UI components (Button, Input, Markdown, ...)
  layout/      Page header, footer, hero, container
  data/        Markdown articles, models, interfaces, enums
  helpers/     Content loading and enum helpers
  styles/      Global CSS
public/        Images and favicons
```

## Getting started

Requires Node.js.

```bash
npm install
```

Create `.env.local` with your Postmark server token:

```
POSTMARK_KEY=your-postmark-server-token
```

```bash
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Build for production     |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint               |
