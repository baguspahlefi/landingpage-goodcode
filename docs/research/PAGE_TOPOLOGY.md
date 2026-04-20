# finetune.id Page Topology

## Overall Layout
Desktop: Two-column side-by-side layout
- Left: Fixed sidebar `md:max-w-[33vw]` white bg — hero/CTA content
- Right: Scrollable dark content `md:ml-[33vw] md:w-[calc(100%-33vw)]` bg-[#0A0A0A]

Mobile: Stacked — hero first, then dark content below

## Fixed/Overlay Elements
- Navbar: `fixed top-0` with `mix-blend-mode:difference` logo (inverts color on dark/light)
- WhatsApp FAB: `fixed bottom-8 right-8` mobile only
- Hamburger menu button: `fixed top-8 right-8 z-50 md:hidden`

## Sections (top to bottom, right scrollable column)
1. **#hero** - Latest Portfolio: video/image grid, 4 items, 2 videos + 2 images
2. **#portfolio** - Featured Portfolio: 8 card grid (2-col), hover reveal arrow
3. **#services** - Our Services: 4 animated cards (2-col grid)
4. **Sticky Scroll CTA** - h-[500vh] scroll-driven 3D card reveal + "Fast. Flawless. Finetuned."
5. **#process** - How It Works: horizontal auto-scrolling feature cards
6. **Branding Gallery** - "Apps, Websites, Branding" + two-row auto-scroll image gallery
7. **#faq** - FAQ (dynamically loaded, shows "Loading FAQs..." in SSR)
8. **#testimonial** - Testimonials: dual marquee (left + right infinite scroll)
9. **Footer** - Centered logo + CTA + copyright

## Z-index Layers
- Sidebar: `md:fixed md:left-0 md:top-0 md:h-screen` z-index below main
- Right content: `sticky top-[20vh]`
- Navbar: `z-50`
- Scroll section overlay: sticky inside h-[500vh] container

## Interaction Models by Section
- Navbar: static + mix-blend-mode inversion
- HeroSidebar: static
- Logo ticker: time-driven CSS animation (`animate-scroll`)
- LatestPortfolio: video autoplay
- FeaturedPortfolio: hover-driven (overlay + zoom + rotate + arrow icon)
- Services: hover-driven (each card has unique hover animation)
- Sticky Scroll: scroll-driven (3D card transforms driven by JS scroll position)
- How It Works: JS auto-scroll OR CSS animation
- Branding Gallery: time-driven CSS marquee animation
- Testimonials: time-driven CSS marquee (marqueeLeft 40s, marqueeRight 40s)
- Footer: static
