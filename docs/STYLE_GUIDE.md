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
**Primary Button**
- **Background**: Sports Accent
- **Text**: White
- **Hover**: Darker Orange
- **Focus**: Ring offset + Accent Ring

**Secondary Button**
- **Background**: Transparent / White
- **Border**: Sports Primary (or White on dark bg)
- **Text**: Sports Primary (or White)
- **Hover**: Background opacity change

### Cards
- **Background**: White (Light Mode) / Slate-800 (Dark Mode)
- **Border**: Optional 1px border for definition
- **Shadow**: `shadow-md` for elevation
- **Padding**: `p-6` standard

### Forms
- **Inputs**: Rounded corners (`rounded-md`), `border-gray-300`, focus ring `ring-sports-accent`.
- **Labels**: `text-sm`, `font-medium`, `text-gray-700`.
- **Validation**: Error text in `text-red-600` below input.

### Modals
- **Overlay**: `bg-gray-500 bg-opacity-75`
- **Panel**: Centered, rounded, shadow-xl, `max-w-lg` standard width.
- **Animation**: Ease-out enter, Ease-in leave.

## 3. Layout & Spacing

### Grid System
- Based on 12-column grid.
- **Gaps**: `gap-4` (1rem), `gap-6` (1.5rem), `gap-8` (2rem).
- **Breakpoints**:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### Spacing Scale
- Standard Tailwind spacing scale (4px increments).
- Common margins/padding: `p-4`, `p-6`, `my-4`, `mb-6`.

## 4. Accessibility (WCAG 2.1 AA)

- **Contrast**: All text must meet 4.5:1 contrast ratio against background.
- **Focus States**: All interactive elements must have visible focus indicators (`focus:ring`).
- **Semantic HTML**: Use `<header>`, `<main>`, `<nav>`, `<footer>`, `<button>`, etc.
- **ARIA**: Use `aria-label` for icon-only buttons; `aria-expanded` for toggles.
- **Dark Mode**: Ensure sufficient contrast in both light and dark themes.
