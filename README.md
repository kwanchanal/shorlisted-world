# ShortListed.World

A multilingual travel planning website that transforms local recommendations into structured, actionable travel guides for Thailand's hidden gems.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI)
- **Internationalization:** next-intl (5 languages: EN, TH, ZH, FR, RU)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
shortlisted-world/
├── app/[locale]/           # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── destinations/       # Destinations pages
│   ├── contributors/       # Contributor profiles
│   ├── about/              # About page
│   ├── privacy/            # Privacy policy
│   └── terms/              # Terms of service
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Header, Footer, LanguageSwitcher
│   ├── home/               # Home page components
│   ├── destinations/       # Destination components
│   ├── itineraries/        # Itinerary components
│   └── shared/             # Shared components
├── data/
│   ├── destinations/       # Destination JSON files
│   ├── itineraries/        # Itinerary JSON files
│   └── contributors/       # Contributor JSON files
├── i18n/
│   ├── messages/           # Translation files (en, th, zh, fr, ru)
│   ├── config.ts           # Locale configuration
│   ├── routing.ts          # i18n routing
│   └── request.ts          # next-intl request config
├── lib/
│   ├── data-loader.ts      # Data fetching utilities
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Utility functions
└── styles/
    └── globals.css         # Global styles & Tailwind
```

## Features

- **Multilingual Support:** Full i18n with 5 languages
- **Destination Guides:** Detailed guides with shortlists, transport playbooks, and itineraries
- **Filter & Search:** Filter destinations by hobbies, vibes, distance, and difficulty
- **Contributor Profiles:** Credit local experts who contribute content
- **Responsive Design:** Mobile-first, works on all devices
- **SEO Optimized:** Proper metadata, structured content

## Sample Destinations

The project includes 3 complete sample destinations:

1. **Koh Kood** - Thailand's last quiet island
2. **Chiang Dao** - Mountain village with cave temples
3. **Khao Sok National Park** - Ancient rainforest

## Adding New Content

### New Destination

1. Create a JSON file in `data/destinations/`
2. Follow the schema in existing files (koh-kood.json)
3. Add translations to destination's `name`, `tagline`, and `overview` fields
4. Update `lib/data-loader.ts` to import the new file

### New Itinerary

1. Create a JSON file in `data/itineraries/`
2. Link it to a destination via `destination_id`
3. Update `lib/data-loader.ts` to import it

### New Contributor

1. Create a JSON file in `data/contributors/`
2. Reference the contributor ID in destinations/itineraries
3. Update `lib/data-loader.ts` to import it

## Deployment

Optimized for Vercel deployment:

```bash
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Design System

### Colors

- Primary/Accent: `#10B981` (green)
- Background: `#FFFFFF`
- Surface: `#F8F9FA`
- Text Primary: `#1A1A1A`
- Text Secondary: `#6B7280`

### Typography

- Headings: Inter (bold/semibold)
- Body: Inter (regular)
- Thai: Noto Sans Thai
- Chinese: Noto Sans SC

## License

All rights reserved.
