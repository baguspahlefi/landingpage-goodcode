# HowItWorksSection Specification

## Overview
- **Target file:** `src/components/HowItWorksSection.tsx`
- **Interaction model:** time-driven (CSS animation auto-scroll)

## DOM Structure
Section header + horizontal scrolling strip of 4 feature cards (duplicated for loop).

## Computed Styles

### Section
- id: process implied from nav link, but no id in HTML
- text-white
- marginTop: mt-[237px]

### Header
- max-w-6xl mb-8
- h2: text-2xl font-medium mb-2
  - "How It Works"
- p: text-[#E0E1EA] text-md
  - "Let's Build Your Professional Website Fast. Flawless. Finetuned."

### Scroll container
- relative flex overflow-hidden

### Inner strip
- flex gap-6 min-w-max px-4

### Fade edges
- absolute left-0 top-0 bottom-0 w-32 z-10
  - background: linear-gradient(to right, rgb(10,10,10), transparent)
- absolute right-0 top-0 bottom-0 w-32 z-10
  - background: linear-gradient(to left, rgb(10,10,10), transparent)

### Feature Card
- w-[320px] md:w-[360px] h-[420px] flex-shrink-0
- borderRadius: rounded-2xl
- border: border-2 border-[#1F1F1F]
- background: bg-[#141414]
- overflow: hidden
- display: flex flex-col justify-between
- group

### Card glow effect
- absolute top-[-10px] left-40 w-[32px] h-[180px] rounded-full rotate-[-21deg]
- background: rgba(247,247,255,0.3) filter:blur(75px)

### Card text area
- relative z-10 p-8 flex flex-col items-start gap-4
- h3: text-xl font-semibold text-[#F9FAFB]
- p: text-[#AAAEBB] text-sm leading-relaxed

### Card image area
- relative w-full h-auto mt-auto flex items-end justify-end

## Feature Cards (4, duplicated for infinite loop)
1. Web Design | "Unleash captivating designs that blend aesthetics with functionality." | /features/Container.png
2. Web Development | "Build robust, high-performance websites with our expert developers." | /features/Code Block.png
3. Copywriting | "Craft compelling and persuasive copy that engages your audience and drives conversions." | /features/Skeleton.png (py-8 px-5)
4. CMS Management | "Implement flexible and easy-to-use platforms to manage your content effortlessly." | /features/Illustration.png (py-4 px-5)

## Animation
Use CSS animation on the strip div:
- animation: scroll 20s linear infinite (same keyframe as logo ticker)
- Items are duplicated so the loop is seamless

## Responsive Behavior
- Horizontal scroll on all breakpoints
- Cards: w-[320px] mobile, md:w-[360px] desktop
