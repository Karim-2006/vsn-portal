# Style Guide & Design System

## 1. Brand Identity

### Colors
**Primary Palette**
- **Sports Primary** (`#1e293b` / `slate-800`): Used for headers, navigation, and primary text.
- **Sports Secondary** (`#3b82f6` / `blue-500`): Used for secondary actions, links, and accents.
- **Sports Accent** (`#f97316` / `orange-500`): High-visibility color for CTAs and highlights.

**Neutral Palette**
- **White** (`#ffffff`): Backgrounds and text on dark backgrounds.
- **Slate 50-900**: A versatile gray scale for backgrounds, borders, and text hierarchy.

**Semantic Colors**
- **Success**: `#22c55e` (Green-500) - For positive states, success messages.
- **Warning**: `#eab308` (Yellow-500) - For warnings, attention needed.
- **Error**: `#ef4444` (Red-500) - For errors, destructive actions.
- **Info**: `#3b82f6` (Blue-500) - For informational messages.

### Typography
**Font Families**
- **Display**: `Oswald`, sans-serif (Headings, heavy weights)
- **Body**: `Inter`, sans-serif (UI text, readability)

**Scale**
- **H1**: 2.25rem (36px) / Bold
- **H2**: 1.875rem (30px) / Bold
- **H3**: 1.5rem (24px) / Semi-bold
- **Body**: 1rem (16px) / Regular
- **Small**: 0.875rem (14px) / Medium

## 2. Component Library

### Buttons
**Variants**
- `primary`: Solid background (Sports Accent), white text.
- `secondary`: White background, border, slate text.
- `danger`: Red background, white text.
- `outline`: Transparent background, primary border.
- `ghost`: Transparent background, slate text.
- `link`: Transparent background, primary text, underline on hover.

**Sizes**
- `sm`: Small (px-3 py-1.5)
- `md`: Medium (px-4 py-2) - Default
- `lg`: Large (px-6 py-3)

### Cards
- **Structure**: Header, Content, Footer slots.
- **Style**: White/Dark bg, rounded-xl, shadow-sm, border.
- **StatsCard**: Specialized card for metrics with icons and trends.

### Tables
- **Style**: Striped rows (optional), hover effects, sticky header.
- **Structure**: Column configuration prop, scoped slots for cells.

### Forms
- **Inputs**: Rounded corners (`rounded-md`), `border-slate-300`, focus ring `ring-primary-500`.
- **Labels**: `text-sm`, `font-medium`, `text-slate-700`.
- **Validation**: Error text in `text-red-600` below input.

### Modals
- **Overlay**: `bg-slate-900/80` backdrop blur.
- **Panel**: Centered, rounded-xl, shadow-2xl.
- **Animation**: Fade/Scale transition.

## 3. Layout & Spacing

### Grid System
- Based on 12-column grid.
- **Gaps**: `gap-4` (1rem), `gap-6` (1.5rem), `gap-8` (2rem).
- **Breakpoints**:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### Admin Layout
- **Sidebar**: Fixed left, collapsible (256px -> 80px), dark theme.
- **Header**: Sticky top, light/dark theme, user actions.
- **Content**: Centered max-width container with padding.

## 4. Accessibility (WCAG 2.1 AA)

- **Contrast**: All text must meet 4.5:1 contrast ratio against background.
- **Focus States**: All interactive elements must have visible focus indicators (`focus:ring`).
- **Semantic HTML**: Use `<header>`, `<main>`, `<nav>`, `<footer>`, `<button>`, etc.
- **ARIA**: Use `aria-label` for icon-only buttons; `aria-expanded` for toggles.
- **Dark Mode**: Ensure sufficient contrast in both light and dark themes.
