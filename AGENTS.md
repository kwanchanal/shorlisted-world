# AGENTS.md - ShortListed.World

## Overview

**ShortListed.World** เป็นเว็บไซต์วางแผนการท่องเที่ยวแบบ multilingual ที่แปลงความรู้ท้องถิ่นให้เป็นคู่มือท่องเที่ยวที่ใช้ได้จริงสำหรับสถานที่ซ่อนเร้นในประเทศไทย

**ปรัชญาหลัก:** "คำแนะนำการท่องเที่ยวที่ดีที่สุดมาจากเพื่อนที่รู้จักสถานที่จริงๆ"

**สิ่งที่เว็บนี้ไม่ใช่:**
- ไม่ใช่แพลตฟอร์มจองห้องพัก
- ไม่ใช่เว็บรวบรวมรีวิว
- ไม่ใช่เว็บ affiliate link

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| i18n | next-intl (5 languages) |
| Maps | Leaflet + React-Leaflet |

---

## Project Structure

```
shorlisted-world/
├── app/[locale]/           # Pages (locale-aware routing)
├── components/             # React components
│   ├── ui/                 # Base UI components (shadcn)
│   ├── layout/             # Header, Footer, LanguageSwitcher
│   ├── home/               # Home page sections
│   ├── destinations/       # Destination-related components
│   ├── itineraries/        # Itinerary components
│   ├── ai/                 # AI search (placeholder)
│   └── shared/             # Shared components
├── data/                   # Static JSON content
│   ├── destinations/       # Destination guides
│   ├── itineraries/        # Itinerary guides
│   └── contributors/       # Contributor profiles
├── i18n/                   # Internationalization
│   └── messages/           # Translation files (en, th, zh, fr, ru)
├── lib/                    # Utilities & helpers
└── styles/                 # Global CSS
```

---

## Features

### 1. Destination Guides
**Path:** `/destinations` และ `/destinations/[slug]`

คู่มือท่องเที่ยวสำหรับจุดหมายปลายทางในประเทศไทย:
- **Hero Image & Overview** - ภาพและรายละเอียดภาพรวม
- **Quick Facts** - เวลาเดินทาง, งบประมาณ, ฤดูกาลที่ดีที่สุด, ภาษา
- **Filter Metadata** - hobbies, vibes, ระยะทาง, ระดับความยาก
- **Local Expert Attribution** - ผู้เขียนจากท้องถิ่น

**ข้อมูลปัจจุบัน:** เกาะกูด, เชียงดาว, อุทยานแห่งชาติเขาสก

---

### 2. ShortLists (รายการแนะนำ)
**Component:** `ShortlistSection.tsx`

หมวดหมู่รายการแนะนำ:
- 🍽️ **Eat** - ร้านอาหาร
- 🏨 **Stay** - ที่พัก
- 🎯 **Do** - กิจกรรม
- ☕ **Cafes** - คาเฟ่
- 💎 **Hidden Gems** - สถานที่ลับ

ข้อมูลแต่ละรายการ:
- ชื่อและคำอธิบาย (multilingual)
- ช่วงราคา (budget/mid/high)
- คำเตือน (watch-out)
- ลิงก์ Google Maps

---

### 3. Transport Playbooks
**Path:** `/destinations/[slug]/transport/[id]`

คู่มือการเดินทางแบบ step-by-step:
- ตัวเลือกการเดินทางหลายแบบ (public, private, ferry, flight, mixed)
- ขั้นตอนพร้อมระยะเวลาและค่าใช้จ่าย
- เคล็ดลับในแต่ละช่วง
- Last-mile guidance
- Pro tips และ buffer recommendations

---

### 4. Itineraries
**Path:** `/destinations/[slug]/itineraries/[id]`

แผนเดินทางสำเร็จรูป:
- รายละเอียดรายวัน
- ช่วงเวลาสำหรับแต่ละกิจกรรม
- ประมาณการค่าใช้จ่าย
- ระดับความยากและงบประมาณ
- Hobby tags
- คำเตือนและข้อควรระวัง

**ตัวอย่าง:** "2-Day Diving & Snorkeling Adventure" ที่เกาะกูด

---

### 5. Contributor Profiles
**Path:** `/contributors/[id]`

โปรไฟล์ผู้เชี่ยวชาญท้องถิ่น:
- รูปภาพและประวัติ (multilingual)
- ประสบการณ์ในพื้นที่
- ความเชี่ยวชาญ
- พื้นที่ที่ครอบคลุม
- Style tags
- Social media links
- รายการ destinations ที่สร้าง

**Contributors ปัจจุบัน:** Jane Mitchell (ตราด), Mark (เชียงใหม่), สมชาย (สุราษฎร์)

---

### 6. Advanced Filtering & Search
**Component:** `FilterPills.tsx`, `DestinationsClient.tsx`

ระบบค้นหาและกรอง:
- ค้นหาด้วยชื่อหรือ tagline
- กรองตาม:
  - **Hobbies:** diving, beach, nature, photography, etc.
  - **Vibes:** chill, secluded, romantic, etc.
  - **Distance:** ระยะทางจากกรุงเทพ
  - **Difficulty:** easy, moderate, challenging

---

### 7. Multilingual Support (i18n)
**Config:** `i18n/config.ts`

รองรับ 5 ภาษา:
| Code | Language | Status |
|------|----------|--------|
| th | ไทย | Default |
| en | English | ✅ |
| zh | 中文 (Simplified) | ✅ |
| fr | Français | ✅ |
| ru | Русский | ✅ |

**Files:** `i18n/messages/*.json`

---

### 8. Static Pages
- **Home** (`/`) - Hero, How It Works, Featured Destinations/Contributors
- **About** (`/about`) - Mission, Values, Approach
- **Privacy Policy** (`/privacy`)
- **Terms of Service** (`/terms`)
- **404 Not Found**

---

## Data Models

### Destination
```typescript
{
  id, slug, name (localized), tagline, heroImage,
  overview, facts, shortlists, transportPlaybooks,
  itineraries, contributor, filters
}
```

### Itinerary
```typescript
{
  id, destination_id, title, description,
  duration, difficulty, budgetBand, hobbies,
  days: [{ activities: [{ time, title, description, price, warnings }] }]
}
```

### Contributor
```typescript
{
  id, name, photo, bio (localized),
  yearsLocal, specialties, coverageAreas,
  styleTags, contributedDestinations, socialLinks
}
```

### Transport Playbook
```typescript
{
  id, title, type, totalTime, totalCost,
  steps: [{ order, duration, cost, tips }],
  lastMileTips, bufferRecommendations, proTips
}
```

---

## Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `Header` | `components/layout/` | Navigation + Language Switcher |
| `LanguageSwitcher` | `components/layout/` | เปลี่ยนภาษา |
| `DestinationCard` | `components/destinations/` | การ์ด destination |
| `ShortlistSection` | `components/destinations/` | Tabs สำหรับ eat/stay/do |
| `FilterPills` | `components/destinations/` | Filter UI |
| `DayPlan` | `components/itineraries/` | Timeline รายวัน |
| `ChatInput` | `components/ai/` | AI search (placeholder) |

---

## Placeholder Features (TODO)

ฟีเจอร์ที่มี skeleton พร้อมแต่ยังไม่ implement:

- [ ] **AI-powered search** - `ChatInput` component
- [ ] **Quick action buttons** - `QuickActions` component
- [ ] **Download itinerary PDF**
- [ ] **Share functionality**
- [ ] **Voice search**
- [ ] **Map integration** - Leaflet installed แต่ยังไม่ใช้งาน

---

## Design System

### Colors
| Purpose | Color |
|---------|-------|
| Primary Accent | `#1E8E3E` (Green) |
| Background | `#FFFFFF` |
| Surface | `#F8F9FA` |
| Text Primary | `#202124` |
| Text Secondary | `#5F6368` |
| Warning | `#F9AB00` |
| Error | `#D93025` |

### Typography
- **Headings:** Inter (bold/semibold)
- **Body:** Inter (regular)
- **Thai:** Noto Sans Thai
- **Chinese:** Noto Sans SC

---

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Lint
npm run lint
```

---

## File Naming Conventions

- **Pages:** `page.tsx` (Next.js App Router convention)
- **Components:** PascalCase (e.g., `DestinationCard.tsx`)
- **Data files:** kebab-case (e.g., `koh-kood.json`)
- **Utils:** camelCase (e.g., `dataLoader.ts`)

---

## Adding New Content

### Add New Destination
1. สร้างไฟล์ JSON ใน `data/destinations/`
2. ใส่ข้อมูลตาม schema: name, slug, overview, shortlists, etc.
3. เพิ่ม translations ใน `i18n/messages/*.json` (ถ้าจำเป็น)

### Add New Itinerary
1. สร้างไฟล์ JSON ใน `data/itineraries/`
2. Link ไปยัง destination ผ่าน `destination_id`

### Add New Contributor
1. สร้างไฟล์ JSON ใน `data/contributors/`
2. Link ไปยัง destinations ผ่าน `contributed_destinations`

---

## Notes for AI Agents

- ข้อมูลทั้งหมดเป็น static JSON ไม่มี database
- ใช้ `lib/data-loader.ts` สำหรับโหลดข้อมูล
- ทุก page รองรับ locale routing (`/[locale]/...`)
- Component ส่วนใหญ่เป็น Server Components ยกเว้นที่มี interactivity
- ใช้ `use client` directive สำหรับ client components
