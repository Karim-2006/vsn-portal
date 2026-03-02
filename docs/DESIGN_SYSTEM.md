# Admin Design System

This document outlines the design system implemented for the Admin Dashboard overhaul. The system focuses on a clean, professional, and warm-toned aesthetic optimized for performance and accessibility.

## **Core Philosophy**
- **Calm & Elegant**: A warm-toned white base (`Stone` / `Warm`) provides a sophisticated foundation.
- **Vibrant Accents**: `Yellow` and `Orange` highlights provide energy and focus on key actions.
- **Production-Ready**: High-contrast typography, consistent spacing, and smooth micro-interactions.

## **Color Palette**

### **Base Colors (Warm Stone)**
| Level | Hex | Usage |
|-------|-----|-------|
| 50 | `#FAFAF9` | Primary Background |
| 100 | `#F5F5F4` | Secondary Background / Input |
| 200 | `#E7E5E4` | Borders / Dividers |
| 800 | `#292524` | Dark Sidebar Background |
| 900 | `#1C1917` | Text Primary / Deep Background |

### **Brand Accents**
| Name | Hex | Usage |
|------|-----|-------|
| **Yellow** | `#FBBF24` | Primary Accents / Warning |
| **Orange** | `#F97316` | Call to Action / Primary Buttons |
| **Accent** | `#F59E0B` | Hover States |

## **Typography**
- **Primary Font**: `Inter` (Sans-serif)
- **Hierarchy**:
  - `h1`: 4xl, font-black, tracking-tight
  - `h2`: 2xl, font-bold, tracking-tight
  - `h3`: lg, font-bold
  - `Body`: sm/base, font-medium, leading-relaxed

## **Responsive Breakpoints**
| Breakpoint | Width | Description |
|------------|-------|-------------|
| `xs` | 320px | Small Mobile |
| `sm` | 640px | Large Mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Small Desktop |
| `xl` | 1280px | Large Desktop |
| `2xl` | 1440px | Ultra-wide |

## **Component Guidelines**

### **Buttons**
- **Primary**: Orange background, white text. Used for main actions.
- **Secondary**: White background, warm-stone border. Used for neutral actions.
- **Accent**: Yellow background, black text. Used for highlight actions.

### **Cards**
- Rounded 2xl (1rem).
- Soft shadow (`shadow-sm`) with lift effect on hover.
- Gradient overlays for image headers.

### **Tables**
- Rounded 2xl container with border.
- `tracking-widest` uppercase headers.
- Row hover effects with action buttons appearing on hover.

## **Accessibility (WCAG 2.1 AA)**
- **Contrast**: All text meets or exceeds 4.5:1 contrast ratio.
- **Focus States**: High-visibility focus rings in `brand-yellow`.
- **Semantic HTML**: Proper use of `main`, `header`, `nav`, and heading levels.

## **Performance Optimization**
- **CSS**: Tailwind JIT for minimal bundle size.
- **Transitions**: CSS-based GPU-accelerated transforms.
- **Images**: Lazy loading and optimized formats.
