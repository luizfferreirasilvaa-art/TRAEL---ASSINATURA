---
name: Industrial Integrity
colors:
  surface: '#f9faf6'
  surface-dim: '#d9dad7'
  surface-bright: '#f9faf6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f1'
  surface-container: '#edeeeb'
  surface-container-high: '#e7e9e5'
  surface-container-highest: '#e2e3e0'
  on-surface: '#191c1b'
  on-surface-variant: '#404944'
  inverse-surface: '#2e312f'
  inverse-on-surface: '#f0f1ee'
  outline: '#717974'
  outline-variant: '#c0c9c3'
  surface-tint: '#376755'
  primary: '#002f21'
  on-primary: '#ffffff'
  primary-container: '#124635'
  on-primary-container: '#81b39d'
  inverse-primary: '#9ed2ba'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#441b18'
  on-tertiary: '#ffffff'
  tertiary-container: '#5f302c'
  on-tertiary-container: '#da9891'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b9eed6'
  primary-fixed-dim: '#9ed2ba'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#1d4f3e'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#fbb5ae'
  on-tertiary-fixed: '#350f0d'
  on-tertiary-fixed-variant: '#6a3935'
  background: '#f9faf6'
  on-background: '#191c1b'
  surface-variant: '#e2e3e0'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  sidebar-width: 260px
  container-padding: 32px
  gutter: 24px
  component-gap: 16px
---

## Brand & Style

The brand personality of the design system is rooted in industrial precision and absolute reliability. It is designed for the high-stakes environment of Production Planning and Control (PCP), where technical accuracy and document integrity are paramount. The UI evokes a sense of "digital steel"—robust, functional, and organized.

The chosen style is **Corporate / Modern** with a lean toward **Minimalism**. By prioritizing whitespace and a restrained color palette, the design system ensures that complex industrial workflows remain legible and stress-free. It avoids decorative flourishes in favor of structural clarity, ensuring users feel they are interacting with a professional tool rather than a consumer app.

## Colors

The palette is anchored by **Trael Green**, a deep, professional industrial green that signifies stability and growth. This is used for primary actions, active navigation states, and brand-identifying elements. 

**Secondary colors** are strictly functional: White (#FFFFFF) serves as the primary canvas for content areas to maximize contrast, while Light Gray (#F9F9F9) is used for background grouping and sidebar foundations to create subtle depth without visual noise. Success states, particularly for 'Finalizado' status, utilize a vibrant yet legible green to ensure immediate recognition of completed tasks within the PCP workflow.

## Typography

The design system utilizes **Inter** exclusively to ensure maximum technical legibility across various screen resolutions. The typeface's neutral, utilitarian character allows the content—contract details, signature status, and technical timestamps—to take center stage.

Hierarchy is established through weight and subtle shifts in scale. Headlines are bold and concise to aid scanning. Body text maintains a comfortable line height (1.5) for reading dense document metadata. Small labels and "all-caps" styles are reserved for status indicators and table headers to provide a clear distinction from interactive data points.

## Layout & Spacing

The layout utilizes a **Fixed Grid** approach for the core interface components to maintain a sense of order. A persistent **260px Sidebar** provides high-level navigation, while the main content area expands to fill the remaining viewport, utilizing a 12-column internal grid for form alignment and data tables.

A strict **8px base unit** rhythm governs all spacing decisions. Large 32px padding is applied to main containers to prevent the interface from feeling crowded—a critical requirement for users managing multiple industrial documents. Component gaps are standardized at 16px to ensure touch targets are clear and visual grouping is intuitive.

## Elevation & Depth

This design system minimizes the use of heavy shadows to maintain a clean, technical aesthetic. Instead, it employs **Tonal Layers** and **Low-Contrast Outlines**. 

Differentiation between the background and the content is achieved through the use of Light Gray (#F9F9F9) for the workspace and pure White (#FFFFFF) for cards and modals. When depth is required—such as for the 'Drag and Drop' widget or active modals—a very soft, neutral shadow with a large blur and low opacity (5-10%) is used to suggest lift without breaking the flat, professional plane of the UI.

## Shapes

The design system adopts a **Soft (Level 1)** roundedness profile. This 4px (0.25rem) base radius provides enough softness to feel modern while maintaining the structural "rectilinear" feel appropriate for industrial PCP software.

- **Standard Elements (Inputs, Buttons):** 4px radius.
- **Large Elements (Cards, Upload Widget):** 8px (rounded-lg) radius.
- **Status Badges:** 12px (rounded-xl) or pill-shaped to distinguish them as non-interactive status markers.

## Components

### Sidebar Navigation
The sidebar uses a dark-themed or very light-gray vertical stack. Icons are line-style (2px stroke) for clarity. The active state is indicated by a "Trael Green" vertical bar on the left edge and a subtle background tint.

### Status Badges
Badges are pill-shaped. 'Finalizado' uses a Trael Green background with white text or a light-green tint with dark-green text for high-contrast accessibility. Other statuses (Pending, Rejected) should follow this high-visibility, low-clutter pattern.

### Drag and Drop Upload Widget
This is a high-emphasis component. It features a dashed border in a medium-gray shade that turns solid Trael Green on hover/drag-over. A prominent 'Upload' icon and clear "Click or Drag" instructions are centered, utilizing the `headline-md` typography level.

### Form Fields
Fields are clean and "ghost-style" or lightly bordered. Labels sit above the input in `body-sm` bold. The focus state is a 2px solid Trael Green border, ensuring the user always knows which field is active during data entry.

### Cards & Lists
Used for document management. Cards have a subtle 1px border (#E0E0E0) rather than a shadow, reinforcing the technical, organized feel of the portal.