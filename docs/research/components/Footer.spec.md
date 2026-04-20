# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** static

## DOM Structure
Full-width dark footer with centered logo + heading + two CTA buttons + subtitle + copyright.

## Computed Styles

### Outer footer element
- position: relative
- width: w-full
- background: bg-zinc-950
- overflow: hidden

### Height/centering
- md:h-[100vh] flex items-center justify-center

### Spacer (decorative top padding)
- pt-[25rem] md:pt-[14rem] (top padding creates space for content below)

### Main content area
- relative max-w-7xl mx-auto md:px-4 pb-45 md:pb-10 pt-20

### Inner flex column
- flex flex-col items-center space-y-[32px]

### Logo
- w-[200px]
- FinetuneLogo SVG with fill: rgb(249,250,251)

### Heading
- text-[32px] md:text-[32px] font-medium text-[#F9FAFB] leading-tight text-center
- "Let's Build Something\nFast. Flawless. Finetuned." (line break after "Something")

### CTA Buttons container
- flex flex-col sm:flex-row gap-3 mt-[32px] mb-8 w-full mx-auto

### Button 1: Free Consultation (red)
- Same red gradient button
- href: whatsapp link

### Button 2: Start Your Brief (light)
- Same secondary gradient button
- href: https://astakona.sg.larksuite.com/share/base/form/shrlgDF86d3TLy5irv1GLxa5AQb

### Subtitle
- text-[#AAAEBB] text-md
- "Book a 30 Min Call"

### Copyright (separate div)
- absolute bottom-[40px] w-full
- text-center text-white text-md
- "© 2026 Finetune.id All rights reserved."

## Assets
- FinetuneLogo from icons.tsx (white fill)

## Responsive Behavior
- md: full-screen height with centered content
- Mobile: natural height with top padding
- Buttons: flex-col mobile, flex-row sm+
