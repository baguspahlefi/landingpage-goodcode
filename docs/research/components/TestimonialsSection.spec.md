# TestimonialsSection Specification

## Overview
- **Target file:** `src/components/TestimonialsSection.tsx`
- **Interaction model:** time-driven (dual marquee: left and right)

## DOM Structure
Section with header (title + CTA button) + two rows of testimonial cards marquee.
Row 1 scrolls left. Row 2 scrolls right.

## Computed Styles

### Section
- id: testimonial
- background: bg-zinc-950 (= #09090b)
- paddingBottom: pb-[100px]
- overflow: hidden

### Header
- max-w-7xl mb-[38px]
- flex items-center justify-between flex-wrap gap-6
- Title: text-[24px] font-regular text-[#F9FAFB]
  - "Trusted By Customers"
- Desktop button (md:block hidden): same red gradient "Book a call"

### Rows container
- space-y-6

### Row 1
- relative flex overflow-hidden
- Inner strip: flex gap-6 flex-nowrap min-w-max
- animation: marqueeLeft 40s linear infinite

### Row 2
- relative flex overflow-hidden
- Inner strip: flex gap-6 flex-nowrap min-w-max
- animation: marqueeRight 40s linear infinite

### Fade edges per row
- absolute left-0 top-0 bottom-0 w-32 z-10 → linear-gradient(to right, rgb(10,10,10), transparent)
- absolute right-0 top-0 bottom-0 w-32 z-10 → linear-gradient(to left, rgb(10,10,10), transparent)

### Testimonial Card
- relative w-[450px] h-[239px] flex-shrink-0
- Inner: relative w-full h-full bg-[#141414] border-2 border-[#1F1F1F] rounded-2xl p-6 shadow-lg overflow-hidden
- Glow: absolute top-[-10px] left-40 w-[32px] h-[180px] rounded-full rotate-[-21deg] background:rgba(247,247,255,0.3) blur-[75px]
- Content: relative z-10 h-full flex flex-col justify-between
  - Quote: text-[#AAAEBB] text-sm leading-relaxed
  - Bottom: space-y-1
    - Company: text-lg font-regular text-[#F9FAFB]
    - Industry: text-sm text-[#AAAEBB]

### Mobile CTA button (below testimonials)
- md:hidden max-w-[140px] mx-auto
- Same red gradient "Book a call"

## Testimonials Row 1 (scrolls left, duplicated for seamless loop)
1. Beauty District | Beauty Clinic | "Working with Finetune has been a game-changer for our clinic. They crafted a beautiful, user-friendly website that truly reflects our brand. Our clients now enjoy the ease of booking treatments online—it's been a fantastic upgrade!"
2. Beauty District | Beauty Clinic | (same)
3. Danan Wingus Sakti | Technology Provider for Oil & Gas | "We needed a professional website to showcase our technology solutions, and Finetune exceeded our expectations. The design is clean, and the functionality is seamless. Highly recommended for B2B industries!"
(Row 1 has 9 cards = 3 unique × 3, loop by repeating)

## Testimonials Row 2 (scrolls right, duplicated)
1. Konakoni | Agency | "Finetune's expertise turned our outdated website into a dynamic and functional platform. The team was professional and efficient, ensuring everything was tailored to our needs."
2. Tangguh Trans | Travel Company | "Finetune delivered exactly what we needed—a stunning, mobile-friendly website that perfectly showcases our travel packages. The process was smooth, efficient, and exceeded our expectations!"
(Row 2 has 6 cards = 2 unique × 3)

## Button Links
- Book a call → https://api.whatsapp.com/send?phone=628889888158&text=Hi%20Finetune!%20I%20need%20a%20professional%20website%20that%20fits%20my%20brand%20and%20I%20am%20interested%20in%20the%20services%20you%20offer.%20Can%20you%20help%3F

## Responsive Behavior
- Works same on all breakpoints (no column changes)
- Desktop CTA visible md+
- Mobile CTA visible below md
