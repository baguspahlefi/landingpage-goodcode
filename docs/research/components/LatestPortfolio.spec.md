# LatestPortfolio Specification

## Overview
- **Target file:** `src/components/LatestPortfolio.tsx`
- **Interaction model:** static (video autoplay)

## DOM Structure
Section with heading + 4-item grid (2 videos + 2 images), each 16:9 ratio.

## Computed Styles

### Section
- id: hero
- paddingTop: pt-[100px] (md), py-16 on mobile
- marginBottom: mb-12 for heading area

### Heading
- text-xl md:text-2xl
- color: text-[#F9FAFB]
- Content: "Latest Portfolio"

### Grid
- display: grid
- gridTemplateColumns: grid-cols-1
- gap: gap-5

### Each item container
- position: relative
- borderRadius: rounded-2xl
- overflow: hidden
- aspect: aspect-[16/9]
- class: group

### Video items
- src, loop, autoPlay, muted, playsInline, preload="auto"
- class: w-full h-full object-cover transition-transform duration-500

### Image items
- class: w-full h-full object-cover transition-transform duration-500

## Content
1. Video: https://cms.finetune.id/uploads/Finetune_Web_Compile_Ending_New_60_FPS_e6f8d3b4e8.mp4
2. Image: /images/latestporto1.webp (alt: "Portfolio item 18")
3. Video: https://cms.finetune.id/uploads/Landing_Page_120_Comp_2_f1de563a53.mp4
4. Image: /images/latestporto2.avif (alt: "Portfolio item 20")

## Responsive Behavior
- Single column on all breakpoints
