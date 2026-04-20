# BrandingGallery Specification

## Overview
- **Target file:** `src/components/BrandingGallery.tsx`
- **Interaction model:** time-driven (two rows of auto-scrolling images)

## DOM Structure
Section with header (title + CTA button) + bordered container with two scrolling image rows + mobile CTA.

## Computed Styles

### Section
- text-white

### Header
- display: flex flex-row mx-auto justify-between mt-[160px] mb-[32px] items-end

### Title
- max-w-[370px] text-2xl font-medium leading-[33.6px] tracking-[-0.48px]
- "Apps, Websites, Branding Everything You Need About Design"

### Desktop CTA button (Book a call)
- hidden md:block
- Same red gradient button as primary

### Bordered container
- relative overflow-hidden rounded-[16px] border-[2px] border-[#1F1F1F] py-[38px]

### Glow effects inside container (2 blurs)
- absolute left-[50%] w-[32px] h-[740px] bg-[#F9FAFB] rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 rotate-[-90deg] z-0
- absolute top-[75%] left-[50%] (same, second glow)

### Row 1 (scrolls left)
- overflow-hidden relative w-full mb-[24px]
- Inner: flex gap-[24px] whitespace-nowrap will-change-transform
- animation: marqueeLeft 40s linear infinite

### Row 2 (scrolls right)
- overflow-hidden relative w-full
- Inner: flex gap-[24px] whitespace-nowrap will-change-transform
- animation: marqueeRight 40s linear infinite

### Each image item
- flex-shrink-0 w-72 h-52 rounded-lg overflow-hidden
- img: w-full h-full object-cover

### Mobile CTA button (inside container, below rows)
- md:hidden max-w-[140px] mt-[38px] mx-auto
- Same red gradient button

## Gallery Images (each row has 4 images, repeated 2x for seamless loop)
1. /images/gallery/gallery-1.webp
2. /images/gallery/gallery-2.webp
3. /images/gallery/gallery-3.webp
4. /images/gallery/gallery-4.webp

## Button Links
- Book a call → https://api.whatsapp.com/send?phone=628889888158&text=Hi%20Finetune!%20I%20need%20a%20professional%20website%20that%20fits%20my%20brand%20and%20I%20am%20interested%20in%20the%20services%20you%20offer.%20Can%20you%20help%3F

## Responsive Behavior
- Desktop: title + button side by side
- Mobile: title only in header, CTA button inside gallery container
