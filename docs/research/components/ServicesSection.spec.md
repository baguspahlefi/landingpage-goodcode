# ServicesSection Specification

## Overview
- **Target file:** `src/components/ServicesSection.tsx`
- **Interaction model:** hover-driven (4 unique hover animations per card)

## DOM Structure
Section header + 2-column grid of 4 service cards.

## Computed Styles

### Section
- id: services
- background: bg-zinc-950
- marginTop: mt-[160px]

### Header
- flex flex-col md:flex-row justify-between space-y-4 mb-[32px]
- Title: text-2xl font-medium text-[#F9FAFB]
- Description: text-md text-zinc-300 max-w-[470px]
- "Providing Professional, Premium, & Exclusive Web Designs With High Quality for Your Business Purposes."

### Grid
- grid grid-cols-1 md:grid-cols-2 gap-5

### Base Card Style
- relative bg-[#141414] border-2 border-[#1F1F1F] rounded-2xl px-4 py-5 overflow-hidden
- group tabindex="0"
- hover:border-zinc-700 focus:border-zinc-700 focus:outline-none transition-all duration-300
- Card preview area: relative bg-[#272930] rounded-lg overflow-hidden h-[258px]
- Card footer: relative pt-6 flex flex-col items-center text-center z-10
  - h3: text-xl font-semibold text-[#F9FAFB] mb-2
  - p: text-md text-[#C1C5D7] max-w-[250px] or max-w-[320px]
  - Two glow blobs: absolute w-24 h-24 bg-[#F7F7FF] rounded-full blur-[100px] opacity-20
    - Left blob: left-[20%] top-1/2 -translate-x-1/2 -translate-y-1/2
    - Right blob: right-[20%] top-1/2 translate-x-1/2 translate-y-1/2

## Card 1: Website Development
- Preview: horizontal scrolling strip of 3 website screenshots
- mask-image: linear-gradient(to right, rgba(0,0,0,0) 0%, rgb(0,0,0) 12.5%, rgb(0,0,0) 87.5%, rgba(0,0,0,0) 100%)
- Strip: flex gap-6, animation:scroll 15s linear infinite
- Images (each h-auto w-[290px] rounded-lg):
  - /services/web/Our Services 1.png
  - /services/web/Our Services 2.png
  - /services/web/Our Services 3.png
  - (repeated 3x for loop)
- Title: "Website Development"
- Desc: "Optimized webistes proven to score 90+ on Google PageSpeed"

## Card 2: Dashboard App Design
- Preview: light/dark split reveal on hover
  - Background: /services/dashboard/Ui Component - Chart.png (light version)
  - Overlay (dark): /services/dashboard/Ui Component - Chart Black.png
  - Overlay starts at translateX(50%), hover → translateX(0) (slides in from right)
  - border-l-[1px] border-white on the overlay, disappears on hover (group-hover:border-transparent)
  - Both div+img: transition-transform duration-400 group-hover:duration-500
- Title: "Dashboard App Design"
- Desc: "Data-driven dashboards enhancing user experience and decision-making."

## Card 3: UI/UX Design & Mobile App
- Preview: two phone screens fan out on hover
  - Mobile 1 (front): /services/mobile/Mobile 1.png — scale-[2] translate-y-[150px] → group-hover:scale-[1.5] translate-y-[70px] -translate-x-[50px]
  - Mobile 2 (back): /services/mobile/Mobile 2.png — opacity-0 scale-[0.85] translate-x-0 → group-hover:opacity-100 translate-x-[70px] translate-y-[70px]
  - Both: transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
- Title: "UI/UX Design & Mobile App"
- Desc: "User-centered interfaces crafted for seamless digital experiences."

## Card 4: Website Maintenance
- Preview: icons grid + center gear logo
  - Icons row: flex gap-4 w-20 h-20 bg-white rounded-2xl items-center justify-center
  - On hover: group-hover:translate-x-28 (entire row slides right)
  - 15 maintenance icons: /services/maintenance/Maintenance Icon-1.png through -15.png
  - Each icon: mix-blend-multiply (blends with white bg)
  - Center gear (absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2):
    - Container: w-[144px] h-[142px] rounded-[2rem] shadow-2xl
    - background: linear-gradient(150deg, rgb(241,95,87) 0%, rgb(189,24,15) 100%)
    - Large gear icon (SettingsGearIcon w-16 h-16 text-white): group-hover:rotate-90 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
    - Small gear (top-right, w-8 h-8): group-hover:-rotate-90 duration-700
- Title: "Website Maintenance"
- Desc: "Ongoing maintenance, security updates, and performance optimization."

## Responsive Behavior
- Mobile: 1 column
- md+: 2 columns
