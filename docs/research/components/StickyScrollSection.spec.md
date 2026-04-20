# StickyScrollSection Specification

## Overview
- **Target file:** `src/components/StickyScrollSection.tsx`
- **Interaction model:** scroll-driven (JS scroll listener animates 3D cards and text)

## DOM Structure
Tall container (500vh) with sticky inner centered content.
As user scrolls through 500vh, 3 cards animate in with 3D perspective transforms.
Text spans animate from opacity 0.2 to 1.0.

## Computed Styles

### Outer Container
- position: relative
- height: h-[500vh]

### Sticky Inner
- position: sticky
- top: top-[5vh] (mobile), md:top-0
- left: 0
- height: h-screen
- width: w-full
- display: flex flex-col items-center justify-center
- overflow: hidden

### 3D Cards Area
- position: relative
- width: w-[300px] md:w-[450px]
- aspect: aspect-[1.4/1]
- marginBottom: mb-[83px]
- perspective: 1000px (inline style)

### Card Base Style (each card)
- position: absolute top-1/2 left-1/2
- width: w-full height: h-full
- borderRadius: rounded-lg overflow-hidden
- transition-all duration-100
- transform-style: preserve-3d

### Card 1 (img1 — left/above)
- Initial: translate(-50%,-50%) translateY(-60px) scale(0.6) rotateX(80deg) opacity:0
- Animate to: translate(-50%,-50%) rotateX(0) scale(1) translateY(0) opacity:1
- Image: /images/scroll-card-1.png

### Card 2 (img2 — center-right)
- Initial: translate(-50%,-50%) translateX(200px) scale(1.1) rotateY(25deg) opacity:0
- Animate to: translate(-50%,-50%) translateX(0) rotateY(0) scale(1) opacity:1
- Image: /images/scroll-card-2.png

### Card 3 (img3 — far right)
- Initial: translate(-50%,-50%) translateX(350px) scale(1.1) rotateY(25deg) opacity:0
- Animate to: translate(-50%,-50%) translateX(0) rotateY(0) scale(1) opacity:1
- Image: /images/scroll-card-3.png

### Text Area
- flex space-x-2 text-[28px] md:text-[40px] font-medium text-gray-100
- Three spans: "Fast." "Flawless." "Finetuned."
- Each starts opacity 0.2, animates to opacity 1

### Subtitle
- color: text-[#E0E1EA]
- textAlign: center
- maxWidth: max-w-[400px]
- font: font-thin
- marginTop: mt-3 marginBottom: mb-6
- "Delivering user-focused website solutions that drive impact and set you apart from the competition."

### CTA Button
- Same red gradient button style
- text: "Start Your Project Today"
- href: https://astakona.sg.larksuite.com/share/base/form/shrlgDF86d3TLy5irv1GLxa5AQb

## Scroll Animation Implementation
Use a useEffect with scroll listener on window. 
Calculate progress = (scrollY - sectionTop) / (sectionHeight - windowHeight), clamped [0, 1].
Divide progress into thirds:
- 0-0.33: card 1 animates in, span 1 → opacity 1
- 0.33-0.66: card 2 animates in, span 2 → opacity 1
- 0.66-1.0: card 3 animates in, span 3 → opacity 1
Use useRef on the outer container to get sectionTop.
Update card transforms and text opacity reactively.

## Responsive Behavior
- Mobile: top-[5vh], cards w-[300px]
- Desktop: top-0, cards w-[450px]
