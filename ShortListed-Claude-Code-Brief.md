# ShortListed.World — Claude Code Brief

## Project Overview
Build a production-ready, multilingual travel planning website for ShortListed.World—a platform that transforms local recommendations into structured, actionable travel guides with complete logistics details.

**Target:** Experience-oriented travelers seeking authentic local experiences beyond typical tourist areas, especially in destinations where information is fragmented.

---

## Tech Stack Requirements

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (for consistent, accessible components)
- **Internationalization:** next-intl or next-i18next
- **Maps:** Leaflet or Mapbox GL JS
- **Icons:** Lucide React

### Data & Content
- **Data Format:** JSON-based content structure
- **Languages:** Thai (th), English (en), Chinese Simplified (zh), French (fr), Russian (ru)
- **Fallback Order:** Selected language → en → th

### Deployment Ready
- Vercel-optimized configuration
- Environment variables setup
- SEO metadata structure
- Performance optimizations (image optimization, lazy loading)

---

## Directory Structure

```
shortlisted-world/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx                 # Home/Landing
│   │   ├── destinations/
│   │   │   ├── page.tsx            # Destinations index
│   │   │   └── [slug]/
│   │   │       ├── page.tsx        # Destination detail
│   │   │       ├── itineraries/
│   │   │       │   └── [id]/page.tsx
│   │   │       └── transport/
│   │   │           └── [id]/page.tsx
│   │   ├── contributors/
│   │   │   └── [id]/page.tsx       # Contributor profile
│   │   ├── about/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   └── layout.tsx
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   └── FriendNoteCard.tsx
│   ├── destinations/
│   │   ├── DestinationCard.tsx
│   │   ├── FilterPills.tsx
│   │   └── DestinationFacts.tsx
│   ├── itineraries/
│   │   ├── ItineraryCard.tsx
│   │   └── DayPlan.tsx
│   └── shared/
│       ├── PriceAnchor.tsx
│       └── TransportTag.tsx
├── data/
│   ├── destinations/
│   │   ├── koh-kood.json
│   │   ├── chiang-dao.json
│   │   └── ...
│   ├── itineraries/
│   │   └── ...
│   ├── contributors/
│   │   └── ...
│   └── schema/
│       ├── destination.schema.json
│       ├── itinerary.schema.json
│       └── contributor.schema.json
├── i18n/
│   ├── ui.json                      # UI translations
│   └── routing.ts                   # Locale routing config
├── lib/
│   ├── data-loader.ts               # Data fetching utilities
│   ├── i18n-helpers.ts
│   └── utils.ts
├── public/
│   ├── images/
│   └── fonts/
└── styles/
    └── globals.css
```

---

## Core Features to Implement

### 1. Home Page (Landing)
**Components:**
- Hero section with dual-column layout:
  - Left: Headline "If we were friends, I'd send you this" + subheadline + CTAs
  - Right: "Friend note" card + sample destination fact card
- Featured destinations carousel/grid
- How it works section (3 key benefits)
- Language switcher in header

**Design:**
- Wide container: 1120–1200px max-width
- Generous whitespace between sections
- Soft card shadows with rounded corners
- Accent green for CTAs and highlights

---

### 2. Destinations Index
**Features:**
- Search input (destination name)
- Filter pills: hobby tags, vibe, distance range, difficulty level
- Destination cards grid (responsive: 1→2→3 columns)
  - Thumbnail image
  - Destination name
  - Tagline
  - 2–3 quick facts (door-to-door time, transport type, budget)
  - "View details" CTA

**Filters:**
```typescript
type Filter = {
  hobbies: string[];      // diving, hiking, coffee, photography, etc.
  vibes: string[];        // chill, adventure, cultural, nature
  distance: [number, number]; // km from Bangkok
  difficulty: string[];   // easy, moderate, challenging
}
```

---

### 3. Destination Detail Page
**Sections:**
1. **Header**
   - Hero image
   - Destination name
   - Location breadcrumb
   - Share button

2. **Overview & Facts**
   - Short description (2–3 paragraphs)
   - Quick facts table:
     - Door-to-door time from Bangkok
     - Main transport type
     - Typical day budget
     - Best season
     - Language(s)
   
3. **Shortlists** (tabbed or accordion)
   - Eat
   - Stay
   - Do
   - Cafés
   - Hidden gems
   
   Each item shows:
   - Name
   - Price range indicator
   - What to watch out for
   - Map pin link

4. **Transport Playbooks**
   - Route-based guides (public/private/ferry)
   - Step-by-step instructions
   - Last-mile tips
   - Buffer time recommendations

5. **Itineraries**
   - 1-day, 2-day, 3-day options
   - Filtered by hobby/interest
   - Cards linking to itinerary detail pages

6. **Contributor Credit**
   - Profile photo + name
   - Expertise tags
   - Last updated date
   - Link to contributor profile

---

### 4. Itinerary Detail Page
**Structure:**
- Itinerary header (name, duration, difficulty, budget band)
- Day-by-day breakdown:
  - Time blocks (with realistic buffers)
  - Activity/place name
  - Description
  - Map link
  - Price estimate
  - "What to avoid" callouts
- Download/share options
- Related itineraries

---

### 5. Transport Detail Page
**Content:**
- Route overview map
- Transport options comparison table
- Step-by-step playbook for each option
- Last-mile guidance
- Timing recommendations (including buffers)
- Cost breakdown
- Pro tips & warnings

---

### 6. Contributor Profile
**Sections:**
- Profile photo & bio
- Credibility indicators (years local, specialties)
- Coverage areas map
- Style tags (diving, coffee, design, nature, etc.)
- Contributed destinations list
- Contact/social links

---

### 7. Legal Pages
- Privacy Policy
- Terms of Service
- Price & Time Disclaimer:
  - "Prices and times are typical ranges based on local knowledge"
  - "Not guarantees—always verify current info"
  - Fair anchor guidance philosophy

---

## Design System Specifications

### Typography
```css
/* Font Stack */
- Default (Latin): Inter or Noto Sans
- Thai: Noto Sans Thai
- Chinese Simplified: Noto Sans SC

/* Hierarchy */
- H1: 48px / 3rem (desktop), 36px / 2.25rem (mobile)
- H2: 36px / 2.25rem (desktop), 28px / 1.75rem (mobile)
- H3: 24px / 1.5rem
- Body: 16px / 1rem
- Small: 14px / 0.875rem

/* Line Height */
- Headings: 1.2
- Body: 1.6
```

### Colors
```css
/* Neutral Base */
--background: #FFFFFF
--surface: #F8F9FA
--surface-2: #F1F3F5
--border: #E9ECEF
--text-primary: #1A1A1A
--text-secondary: #6B7280

/* Accent */
--accent-green: #10B981 (or similar nature-inspired green)
--accent-green-hover: #059669
--accent-green-light: #D1FAE5

/* Semantic */
--warning: #F59E0B
--error: #EF4444
--success: #10B981
```

### Spacing
```css
/* Use 8px base unit (Tailwind default) */
- Section padding: 80px (py-20)
- Card padding: 24px (p-6)
- Component gaps: 16px (gap-4), 24px (gap-6)
```

### Components
- **Cards:** Soft shadows, 12px border radius, hover lift effect
- **Pills/Tags:** Small, rounded-full, bg-gray-100, text-sm
- **Buttons:** 
  - Primary: bg-accent-green, text-white, px-6 py-3
  - Secondary: border-gray-300, hover:bg-gray-50
- **Icons:** Lucide React, 20px default size

---

## Data Schema Examples

### Destination JSON
```json
{
  "id": "koh-kood",
  "slug": "koh-kood",
  "name": {
    "th": "เกาะกูด",
    "en": "Koh Kood",
    "zh": "沽岛"
  },
  "tagline": {
    "en": "Thailand's last quiet island",
    "th": "เกาะสงบสุดท้ายของไทย"
  },
  "hero_image": "/images/destinations/koh-kood-hero.jpg",
  "overview": {
    "en": "Koh Kood remains one of...",
    "th": "เกาะกูดยังคงเป็น..."
  },
  "facts": {
    "door_to_door_time": "6-7 hours from Bangkok",
    "transport_type": "Van + Ferry",
    "daily_budget": "1,500-3,000 THB",
    "best_season": "Nov-Apr",
    "languages": ["Thai", "English (limited)"]
  },
  "shortlists": {
    "eat": [ /* array of places */ ],
    "stay": [ /* array of places */ ],
    "do": [ /* array of activities */ ]
  },
  "transport_playbooks": [ /* array of route guides */ ],
  "itineraries": ["koh-kood-2day-diving", "koh-kood-3day-chill"],
  "contributor_id": "jane-expat-trat",
  "last_updated": "2025-01-15",
  "filters": {
    "hobbies": ["diving", "beach", "nature"],
    "vibes": ["chill", "secluded"],
    "distance_km": 350,
    "difficulty": "moderate"
  }
}
```

### Itinerary JSON
```json
{
  "id": "koh-kood-2day-diving",
  "destination_id": "koh-kood",
  "title": {
    "en": "2-Day Diving & Snorkeling",
    "th": "2 วัน ดำน้ำและดำน้ำตื้น"
  },
  "duration_days": 2,
  "difficulty": "easy",
  "budget_band": "2,000-4,000 THB/day",
  "days": [
    {
      "day": 1,
      "activities": [
        {
          "time": "08:00 - 09:30",
          "title": "Ferry to Koh Kood",
          "description": "...",
          "price_estimate": "600 THB",
          "map_link": "...",
          "warnings": ["Book ferry in advance during high season"]
        }
      ]
    }
  ]
}
```

### UI Translations (i18n/ui.json)
```json
{
  "en": {
    "nav": {
      "destinations": "Destinations",
      "about": "About",
      "contribute": "Contribute"
    },
    "filters": {
      "search_placeholder": "Search destinations...",
      "hobbies": "Hobbies",
      "vibes": "Vibes",
      "distance": "Distance",
      "difficulty": "Difficulty"
    }
  },
  "th": {
    "nav": {
      "destinations": "จุดหมายปลายทาง",
      "about": "เกี่ยวกับ",
      "contribute": "มีส่วนร่วม"
    }
  }
}
```

---

## Implementation Priorities

### Phase 1: Core Structure (Week 1)
- [ ] Next.js project setup with TypeScript + Tailwind
- [ ] Directory structure
- [ ] i18n configuration
- [ ] Design system (colors, typography, base components)
- [ ] Layout components (Header, Footer, LanguageSwitcher)

### Phase 2: Home & Destinations (Week 2)
- [ ] Home page with hero and featured destinations
- [ ] Destinations index with search & filters
- [ ] Destination card component
- [ ] Basic data loader utilities

### Phase 3: Destination Details (Week 3)
- [ ] Destination detail page layout
- [ ] Shortlists sections
- [ ] Facts display component
- [ ] Sample data for 2-3 destinations

### Phase 4: Itineraries & Transport (Week 4)
- [ ] Itinerary detail page
- [ ] Day-by-day breakdown component
- [ ] Transport playbook page
- [ ] Map integration

### Phase 5: Contributors & Polish (Week 5)
- [ ] Contributor profile pages
- [ ] Legal pages
- [ ] SEO optimization
- [ ] Performance audit
- [ ] Accessibility review

---

## Success Criteria

**Technical:**
- ✅ Lighthouse score: 90+ across all metrics
- ✅ Fully responsive (mobile-first)
- ✅ Type-safe with TypeScript
- ✅ Accessible (WCAG 2.1 AA minimum)
- ✅ i18n working for all 5 languages

**User Experience:**
- ✅ Clear information hierarchy
- ✅ Intuitive navigation
- ✅ Fast page loads (<2s)
- ✅ Readable on all devices
- ✅ Feels like "a local friend helping you plan"

**Content Quality:**
- ✅ At least 3 complete destination examples
- ✅ 2+ itineraries per destination
- ✅ Complete transport playbooks
- ✅ Realistic pricing and timing data

---

## Key Differences from Generic Travel Sites

This is NOT:
- ❌ A booking platform
- ❌ A review aggregator
- ❌ A comprehensive database

This IS:
- ✅ Curated local knowledge
- ✅ Practical logistics layer
- ✅ Honest price anchors
- ✅ Real-world timing (with buffers)
- ✅ Focused on non-obvious destinations

**Tone:** Helpful local friend, not marketing copy. Short sentences. No fluff. Practical > promotional.

---

## Questions to Resolve During Build

1. **Map provider:** Leaflet (free, OSM) vs Mapbox (paid, prettier)?
2. **Search:** Client-side filtering vs Algolia/Meilisearch?
3. **CMS:** Pure JSON vs Contentful/Sanity for future contributor portal?
4. **Analytics:** Privacy-focused (Plausible) vs Google Analytics?

---

## Deliverables

- ✅ Complete Next.js codebase
- ✅ README with setup & run instructions
- ✅ Sample data for 3+ destinations
- ✅ Component storybook/documentation
- ✅ Deployment guide (Vercel)
- ✅ Basic content contribution guide

---

**Ready to code?** Let's build a travel platform that actually helps people explore beyond the obvious. 🌏