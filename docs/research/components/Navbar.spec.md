# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Interaction model:** static + mix-blend-mode:difference color inversion

## DOM Structure
Fixed nav bar at top of page with logo on left + nav links on right.
On mobile: shows only logo. On desktop (md): shows logo + links.
Separate hamburger button fixed top-right on mobile.

## Computed Styles

### Container
- position: fixed
- top: 0
- width: full (md:w-full) but default w-[167px]
- display: flex
- alignItems: center
- justifyContent: space-between
- padding: 32px (p-[32px]) on mobile, py-[26px] on md
- backgroundColor: transparent
- zIndex: 50
- mix-blend-mode: difference (on nav element)
- color: black (appears as white on dark backgrounds via mix-blend-mode:difference)

### Logo container
- width: w-[167px] on mobile, md:w-[200px]
- mix-blend-mode: difference
- color: #E0E1EA
- SVG: FinetuneLogo component, fill="currentColor", w-auto h-auto

### Nav links (desktop only, hidden on mobile)
- display: hidden md:flex
- gap: space-x-4
- mix-blend-mode: difference
- color: #E0E1EA
- font: font-sans font-extralight text-base leading-[20px] tracking-normal align-middle
- hover: hover:text-white + transition-colors

### Hamburger button (mobile only, separate element)
- position: fixed top-8 right-8 z-50
- size: w-10 h-10
- border: border border-gray-300
- background: bg-[#EEEFF5]
- border-radius: rounded-lg
- display: flex flex-col items-center justify-center gap-1.5
- hover: hover:bg-gray-300 transition-colors
- md:hidden

## Nav Links
1. Portfolio → /portfolio
2. Services → /#services
3. How it Works → /#process
4. FAQ → /#faq
5. Testimonials → /#testimonial

## Assets
- Logo: FinetuneLogo SVG component from icons.tsx

## Responsive Behavior
- Desktop: logo + nav links
- Mobile: logo only in nav, hamburger button separate
- No scroll behavior (stays transparent always)
