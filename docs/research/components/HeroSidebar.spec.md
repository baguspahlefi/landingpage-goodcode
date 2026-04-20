# HeroSidebar Specification

## Overview
- **Target file:** `src/components/HeroSidebar.tsx`
- **Interaction model:** static (logo ticker is time-driven)

## DOM Structure
Fixed left sidebar on desktop (33vw max), full-width stacked block on mobile.
White background. Contains:
1. (Empty spacer for logo height)
2. H1 hero heading
3. Subtitle paragraph
4. Two CTA buttons (Free Consultation + Start Your Brief)
5. "Trusted by industry leaders" logo ticker

## Computed Styles

### Container (aside)
- position: md:fixed md:left-0 md:top-0 md:h-screen md:max-w-[33vw]
- width: w-full
- background: bg-white
- display: flex flex-col
- overflow-y: overflow-y-auto
- padding: p-[32px]

### Spacer (empty logo placeholder)
- display: inline-block
- margin-bottom: mb-[41px]
- height: h-[24px]

### H1 Heading
- fontSize: text-[32px]
- maxWidth: max-w-[480px]
- fontWeight: font-medium
- color: text-[#0A0A0A]
- lineHeight: leading-[38.4px]
- letterSpacing: tracking-[-0.96px]
- marginBottom: mb-[8px]
- Content: "Get a website that loads 3x faster and converts 20% more visitors"

### Subtitle paragraph
- color: text-[#383C46]
- fontSize: text-size-[16px] (16px)
- maxWidth: max-w-[480px]
- Content: "Your business deserves a website that works as your 24/7 salesperson attracting traffic, building credibility, and converting leads into paying customers"

### CTA Buttons container
- display: flex flex-col sm:flex-row
- gap: gap-3
- marginTop: mt-[32px]
- marginBottom: mb-8

### Primary Button ("Free Consultation")
- Link: https://api.whatsapp.com/send?phone=628889888158&text=Hi%20Finetune!%20I%20need%20a%20professional%20website%20that%20fits%20my%20brand%20and%20I%20am%20interested%20in%20the%20services%20you%20offer.%20Can%20you%20help%3F
- borderRadius: 320px
- Outer gradient border: linear-gradient(180deg, rgb(251,205,203) 0%, rgb(235,33,21) 100%)
- Inner button: linear-gradient(180deg, rgb(241,95,87) 0%, rgb(235,30,19) 100%)
- boxShadow: rgba(238,62,52,0.2) 0px 2px 2px 0px
- padding: px-8 py-3
- text: "Free Consultation"
- text color: text-[#F9FAFB]
- text style: leading-[22.4px] font-small text-base m-0 whitespace-nowrap

### Secondary Button ("Start Your Brief")
- Link: https://astakona.sg.larksuite.com/share/base/form/shrlgDF86d3TLy5irv1GLxa5AQb
- borderRadius: 320px
- Outer gradient border: linear-gradient(rgb(120,120,120) 0%, rgb(202,203,204) 100%)
- Inner background: rgb(245,246,247) (light gray, almost white)
- boxShadow: rgba(36,41,50,0.2) 0px 2px 2px 0px
- padding: py-3 px-8
- text: "Start Your Brief"
- text color: rgb(10,10,10) (black)

### Trusted by section
- position: md:absolute md:bottom-10 md:left-8 mt-[10vh]
- "Trusted by industry leaders" label: text-lg font-small text-[#0A0A0A] mb-3 leading-[120%] tracking-[-0.10%]

### Logo ticker container
- relative overflow-hidden h-[32px] md:max-w-[27.865vw]
- Left fade: absolute left-0 w-20 bg-gradient-to-r from-white to-transparent z-10
- Right fade: absolute right-0 w-20 bg-gradient-to-l from-white to-transparent z-10

### Logo ticker strip
- class: flex gap-4 animate-scroll items-center h-[40px]
- animation: animate-scroll (from globals.css, scrolls left infinitely at 20s)
- Each logo: flex-shrink-0 grayscale hover:grayscale-0 transition-all flex items-center
- Each img: object-contain w-auto max-w-[75px] max-h-[32px]

## Brand Logos (duplicated 2x for seamless loop)
1. Devin: /images/brands/devin.png (74x23)
2. Tangguh: /images/brands/tangguh.png (75x22)
3. Wisnu: /images/brands/wisnu.png (67x25)
4. Arcelon: /images/brands/arcelon.png (96x18)
5. Jawa Arta: /images/brands/jawa-arta.png (82x20)
6. DWS: /images/brands/dws.png (40x41)

## Responsive Behavior
- Desktop (md+): fixed left panel, 33vw wide, h-screen
- Mobile: full-width block at top, sticky top-0
- Buttons: flex-col on mobile, flex-row on sm+
