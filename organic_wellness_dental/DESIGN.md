---
name: Organic Wellness Dental
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#414939'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#717a68'
  outline-variant: '#c1cab4'
  surface-tint: '#336b00'
  primary: '#336b00'
  on-primary: '#ffffff'
  primary-container: '#78c043'
  on-primary-container: '#224b00'
  inverse-primary: '#90da59'
  secondary: '#00629e'
  on-secondary: '#ffffff'
  secondary-container: '#69b6fe'
  on-secondary-container: '#004673'
  tertiary: '#be0d17'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff8e83'
  on-tertiary-container: '#89000a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#abf772'
  primary-fixed-dim: '#90da59'
  on-primary-fixed: '#0b2000'
  on-primary-fixed-variant: '#255100'
  secondary-fixed: '#cfe5ff'
  secondary-fixed-dim: '#9acbff'
  on-secondary-fixed: '#001d34'
  on-secondary-fixed-variant: '#004a78'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000c'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '600'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-padding: 120px
---

## Brand & Style
The design system is rooted in the intersection of premium healthcare and high-end lifestyle editorial. It rejects the clinical coldness of traditional dentistry in favor of a "Wellness Sanctuary" aesthetic. The brand personality is welcoming and sophisticated, aiming to reduce patient anxiety through visual serenity and spatial breathing room.

The style combines **Minimalism** with **Glassmorphism** and **Organic Geometry**. Expect heavy use of whitespace, fluid "blob" shapes that break traditional grid containers, and translucent layered surfaces that suggest depth and transparency. The emotional response should be one of calm, professional excellence, and modern comfort.

## Colors
The palette is dominated by **Warm White (#FCFCFA)** and **Soft Mint (#F3F7F2)** to create an airy, clinical-yet-comfortable foundation. **Fresh Green (#78C043)** serves as the primary brand anchor, symbolizing health and vitality. 

**Minimal Blue (#1E7BBF)** is reserved for subtle highlights or secondary call-to-actions, while **Strategic Red (#D72626)** is used exclusively for urgent information or critical alerts, ensuring it doesn't disturb the overall tranquility. Text utilizes a softened **Dark Gray (#2F2F2F)** rather than pure black to maintain the premium, editorial feel.

## Typography
The typographic hierarchy prioritizes readability and editorial elegance. **Plus Jakarta Sans** provides a friendly, contemporary character for headings, utilizing semi-bold weights and tight letter-spacing for a modern "lifestyle magazine" look. 

**Inter** is used for all functional body text and labels, ensuring high legibility and a systematic, clean feel. Large display type should be used sparingly to anchor key sections, while body text maintains generous line height to enhance the airy, unhurried atmosphere of the design system.

## Layout & Spacing
The system utilizes a **Fixed Grid** for core content stability, but encourages **Asymmetrical Compositions** where images and organic shapes "leak" outside of the standard columns. 

Large-scale vertical spacing (120px+) is used between sections to enforce the "airy" brand pillar. Content blocks should be staggered—avoiding strict horizontal alignment—to create a rhythmic, natural flow as the user scrolls. Mobile layouts simplify to a single-column flow with reduced margins (24px) but retain the generous vertical breathing room between elements.

## Elevation & Depth
Depth is achieved through **Glassmorphism** and **Ambient Shadows**. Floating elements like the navigation bar and primary cards use a backdrop-filter (blur: 12px) and a highly diffused, low-opacity shadow (Color: Primary Green, Opacity: 8%, Blur: 30px) to appear as if they are hovering gently above the warm white surface.

Tonal layering is preferred over heavy shadows for secondary elements; use the Mint background to differentiate sections rather than adding borders. The "depth" should feel like soft morning light hitting translucent surfaces, never heavy or artificial.

## Shapes
The shape language is defined by extreme **Roundedness** and **Organic Blobs**. Buttons and navigation bars use a pill-shape (full radius), while images and cards utilize large, soft corners (rounded-xl/2rem). 

To differentiate from standard corporate systems, incorporate "blob" masks for background decorative elements or secondary image treatments. These organic shapes should be asymmetrical and fluid, echoing the natural curves of wellness-inspired design.

## Components
- **Pill Navbar:** A floating, centered navigation bar with a glassmorphic background (translucent white + blur). Items use subtle hover fades.
- **Service Blocks:** Staggered cards with large `rounded-xl` corners. Use the Mint background for every second card to create visual rhythm.
- **Buttons:** Primary buttons are pill-shaped, using the Fresh Green background with white text. Hover states should include a soft vertical lift and a slightly deepened shadow.
- **Input Fields:** Search and form fields are fully rounded with a subtle 1px border in a pale neutral and a soft inner shadow on focus.
- **Layered Collages:** Use overlapping images with varying border-radii. One image in the stack may use an organic "blob" mask to break the rectangular grid.
- **Masonry Gallery:** For dental results or clinic interiors, use a masonry layout with varied aspect ratios and soft-focus hover transitions.