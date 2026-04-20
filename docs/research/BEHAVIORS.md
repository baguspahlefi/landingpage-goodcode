# finetune.id Behaviors

## Global
- Font: `interDisplay` (self-hosted Inter Display), weights 100-900
- Dark background: #0A0A0A for right column
- White sidebar bg for left column

## Navbar
- Fixed position, `mix-blend-mode:difference` on logo container (inverts colors)
- Logo color: `#E0E1EA` with mix-blend-mode:difference => appears white on dark, black on white bg
- Nav links: `font-extralight text-base` with `mix-blend-mode:difference`

## Logo Ticker (Trusted by industry leaders)
- `animate-scroll` class: horizontal infinite scroll animation
- Logos: grayscale by default, hover removes grayscale
- Fade mask: gradient left/right overlays
- CSS keyframe needed: `@keyframes scroll { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`

## Portfolio Cards Hover
- Dark overlay: bg-[#0A0A0A]/0 → bg-[#0A0A0A]/50 (duration-500)
- Image: scale-110 + rotate-3 (duration-700)
- Arrow icon: opacity-0 scale-0 → opacity-100 scale-100 (duration-500)

## Services Cards Hover (4 cards, each unique)
1. **Website Dev**: scrolling images strip (animation:scroll 15s linear infinite)
2. **Dashboard App**: split image reveal (translateX from 50% → 0, border-l reveals)
3. **UI/UX Mobile**: two phone screens fan out on hover (scale + translate + cubic-bezier spring)
4. **Website Maintenance**: icons translate-x + center gear rotates 90deg

## Sticky Scroll Section
- Container: `relative h-[500vh]`
- Sticky inner: `sticky top-[5vh] md:top-0 h-screen flex items-center justify-center`
- 3 cards reveal as you scroll through 500vh with JS
- Text spans: opacity 0.2 default, animate to 1 as cards reveal
- "Start Your Project Today" CTA button at bottom

## How It Works (Horizontal Scroll)
- Cards: `w-[320px] md:w-[360px] h-[420px]` in a horizontal flex container
- Auto-scrolling: likely CSS animation or IntersectionObserver + JS
- Fade edges: gradient left/right overlays (same pattern as testimonials)

## Testimonials Marquee
- Row 1: `animation:marqueeLeft 40s linear infinite`
- Row 2: `animation:marqueeRight 40s linear infinite`
- Card size: `w-[450px] h-[239px]`
- CSS keyframes needed:
  - `@keyframes marqueeLeft { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`
  - `@keyframes marqueeRight { 0% { transform: translateX(-50%) } 100% { transform: translateX(0) } }`
- Fade edges: gradient overlays

## Branding Gallery
- Two rows of images, each scrolling in opposite directions
- Images: `w-72 h-52` from framerusercontent.com
- Similar marquee animation as testimonials

## Buttons
- Primary (red): `linear-gradient(180deg, rgb(241,95,87) 0%, rgb(235,30,19) 100%)`
  with 1px gradient border: `linear-gradient(180deg, rgb(251,205,203) 0%, rgb(235,33,21) 100%)`
  shadow: `rgba(238,62,52,0.2) 0px 2px 2px 0px`
  border-radius: 320px
- Secondary (light): `background: rgb(245,246,247)` with gradient border gray
  text color: `rgb(10,10,10)`
