# STEELS CASE Design Guidelines

## Design Approach
**Reference-Based**: Gaming marketplace aesthetic inspired by CS:GO case opening sites, Rust marketplace, and modern gaming platforms. Dark, immersive interface with premium feel and excitement-driven interactions.

## Core Design Philosophy
- **Dark & Atmospheric**: Deep backgrounds with strategic accent lighting
- **Energy & Excitement**: Vibrant gradients and glows for high-value moments
- **Premium Gaming**: Polished components with depth and dimensionality
- **Clear Hierarchy**: Important actions (open case, prices) demand attention

---

## Typography

**Font Families**:
- Primary: 'Space Grotesk' (700, 600, 500) - Headings, UI elements, buttons
- Secondary: 'Inter' (600, 500) - Body text, descriptions

**Hierarchy**:
- Hero H1: 40px (desktop) / 30px (mobile), weight 800, tight line-height 1.1
- Section H2: 28px, weight 700
- Card Titles: 22px, weight 800
- Navigation: 14px, weight 600
- Body Text: 16px, weight 500
- Eyebrow Labels: 12px, weight 600, uppercase, letter-spacing 1px

---

## Layout System

**Spacing Units**: Use Tailwind spacing: 2, 4, 6, 8, 12, 16, 20, 24, 32 units
- Component padding: p-6 to p-8
- Section spacing: py-20 (desktop), py-12 (mobile)
- Card gaps: gap-3 to gap-4
- Element margins: m-2, m-4

**Grid Systems**:
- Case catalog: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3`
- Hero sections: Two-column splits with 60/40 ratio
- Max container width: 1240px with px-6 padding

---

## Component Library

### Navigation Bar
- Sticky positioned (top-12)
- Glass morphism: backdrop-blur-xl with rgba background
- Three-zone layout: Brand | Nav Links | Actions
- Height: 80px with p-4
- Border: 1px subtle stroke with shadow

### Case Cards
- Aspect ratio: 4:5 for case images
- Structure: Image → Title → Price/Rarity footer
- Hover: translateY(-4px) with shadow increase
- Border radius: 18px
- Rarity indicator: Pill badge bottom-right

### Modal Overlays
- Full viewport backdrop: rgba(0,0,0,0.85) with blur
- Content card: max-width 900px, centered
- Two-column layout: Case visual (40%) | Details (60%)
- Drop table: Scrollable list with percentage bars
- Close button: Absolute top-right, 40px circle

### Roulette Animation
- Horizontal strip below modal content
- Item width: 120px, centered alignment
- Smooth CSS transform animation: 3s ease-out
- Winner highlight: Scale(1.15) with glow effect

### Buttons
- Height: 44px (primary), 36px (secondary)
- Border radius: 12px
- Primary: Linear gradient (orange→green) with shadow
- Ghost: Transparent with border, hover fills
- Icon spacing: gap-2 between icon and text

### Pills & Badges
- Border radius: 999px (full round)
- Padding: py-2 px-3
- Online indicator: Green glow with pulse animation
- Rarity badges: Color-coded backgrounds (subtle)

### Forms
- Input height: 44px
- Label above input: text-sm, mb-2
- Focus state: Accent border with subtle glow
- Error state: Red border with shake animation

---

## Images

**Hero Section**: 
- Large featured case image (600x600px minimum)
- Background: Subtle gradient overlay
- Position: Right side of hero split

**Case Catalog**:
- Case images: 400x500px, centered product shots
- Format: PNG with transparency preferred
- Consistent lighting and perspective across all cases

**Background Elements**:
- Gradient glows: Large blur circles (360px-420px) positioned off-canvas
- Grid overlay: Subtle repeating pattern at 0.06 opacity
- No photographic backgrounds - maintain dark solid base

---

## Animations

**Minimal Motion**:
- Button hover: translateY(-2px), 160ms ease
- Card hover: translateY(-4px), 160ms ease  
- Modal entry: Fade + scale from 0.95, 240ms ease-out
- Toast notifications: Slide up from bottom, 200ms

**Roulette Spin**: 
- Single use case only
- Duration: 3000ms cubic-bezier(0.17, 0.67, 0.12, 0.99)
- No repeating animations elsewhere

---

## Critical Layout Notes

**Landing Page Sections** (in order):
1. Hero: Two-column with featured case + value props
2. Catalog: Full-width grid with filters/sort
3. How It Works: Three-column feature explanation
4. Recent Wins: Horizontal scrolling feed
5. Footer: Multi-column with links, social, legal

**Viewport Management**:
- Hero: 85vh max-height, natural content flow
- Sections: Auto height based on content
- No forced 100vh constraints on content sections

**Multi-Column Usage**:
- Case grid: 4 columns desktop, 2 tablet, 1 mobile
- Feature benefits: 3 columns desktop, stack mobile
- Footer: 4 columns desktop, 2 tablet, stack mobile

---

## Quality Standards

- All interactive elements have clear hover/active states
- Consistent 18px border radius for cohesive feel
- Shadows: Layered approach - subtle borders + soft shadows
- Accessibility: Maintain sufficient contrast (4.5:1 minimum)
- Loading states: Skeleton screens for case images
- Empty states: Friendly messages with suggested actions