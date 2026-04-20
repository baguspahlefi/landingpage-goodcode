# FeaturedPortfolio Specification

## Overview
- **Target file:** `src/components/FeaturedPortfolio.tsx`
- **Interaction model:** hover-driven (overlay + zoom + rotate + arrow)

## DOM Structure
Section with header (title + description) + 2-column grid of 8 portfolio cards.

## Computed Styles

### Section
- id: portfolio
- background: bg-[#0A0A0A]
- paddingTop: pt-24

### Header
- display: flex flex-col md:flex-row md:justify-between md:items-start
- gap: gap-4
- marginBottom: mb-[32px]

### Title
- text-2xl font-medium text-[##F9FAFB] (note: double hash is a typo in source, should be #F9FAFB)

### Description
- text-md text-zinc-300 max-w-[470px]
- "Take a closer look at how we deliver professional, user-centered website solutions tailored to businesses of all sizes."

### Grid
- grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-[20px] mb-8

### Portfolio Card
- group relative block overflow-hidden transition-all duration-300
- Aspect: aspect-[3/2] overflow-hidden rounded-2xl

### Card Image Container
- absolute inset-0 transition-all duration-700
- hover: scale-110 rotate-3 (group-hover:scale-110 group-hover:rotate-3)

### Dark Overlay
- absolute inset-0 bg-[#0A0A0A]/0
- hover: bg-[#0A0A0A]/50 (group-hover:bg-[#0A0A0A]/50)
- transition: duration-500 z-10

### Arrow Icon (appears on hover)
- absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
- w-16 h-16 bg-white rounded-full flex items-center justify-center
- opacity-0 scale-0 → group-hover:opacity-100 group-hover:scale-100
- transition: duration-500 z-20
- Icon: ArrowUpRightIcon w-8 h-8 text-black

### Card Info (below image)
- padding: pt-4
- Title: text-lg font-small text-[#F9FAFB]
- Meta: flex items-center gap-2 text-sm text-zinc-400
  - Year, dot (w-1 h-1 rounded-full bg-zinc-400), Category

### View All Button
- centered, same red gradient button style
- text: "View All Portfolio"
- href: /portfolio

## Portfolio Items
1. Quaka Logistic | /images/portfolio/quaka-logistic.webp | 2025 | B2C | href:/portfolio/quaka-logistic
2. Praglas Raya | /images/portfolio/praglas-raya.webp | 2025 | Chemical | href:/portfolio/praglas-raya
3. Artmosphere Design | /images/portfolio/artmosphere-design.webp | 2025 | Agency | href:/portfolio/artmosphere-design
4. Arcelon Residence | /images/portfolio/arcelon.webp | 2024 | Real Estate | href:/portfolio/arcelon
5. PT Danan Wingus Sakti | /images/portfolio/danan.webp | 2024 | Oil & Gas | href:/portfolio/pt-danan-wingus-sakti
6. Multi Power Aditama | /images/portfolio/multi-power-aditama.webp | 2025 | Heavy Equipment | href:/portfolio/multi-power-aditama
7. Katiga Consulting | /images/portfolio/katiga.webp | 2025 | Consulting | href:/portfolio/katiga
8. PMTS | /images/portfolio/pmts.webp | 2025 | Engineering | href:/portfolio/pmts

## Responsive Behavior
- Mobile: 1 column
- sm+: 2 columns
