# WhatsAppFAB Specification

## Overview
- **Target file:** `src/components/WhatsAppFAB.tsx`
- **Interaction model:** hover-driven

## DOM Structure
Fixed floating action button (mobile only) at bottom-right.

## Computed Styles
- position: fixed
- bottom: bottom-8
- right: right-8
- z-index: z-[99999]
- display: md:hidden (mobile only)
- background: bg-[#FFFFFF]
- color: text-black
- padding: p-2
- borderRadius: rounded-full
- boxShadow: shadow-lg
- hover: hover:bg-[#20BD5C] hover:shadow-xl hover:-translate-y-0.5
- active: active:translate-y-0
- transition: transition-all duration-300
- fontWeight: font-semibold

## Content
- WhatsApp icon (svg, 24x24)
- href: https://api.whatsapp.com/send?phone=628889888158&text=Hi%20Finetune!%20I%20need%20a%20professional%20website%20that%20fits%20my%20brand%20and%20I%20am%20interested%20in%20the%20services%20you%20offer.%20Can%20you%20help%3F
- target: _blank rel: noopener noreferrer
