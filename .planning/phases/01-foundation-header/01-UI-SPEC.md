# UI Design Contract: Phase 01 - Foundation & Header

**Defined:** 2026-04-30
**Status:** Approved

## Visual Language

### Color Palette
- **Brand Green**: `#4d8a00` (Main buttons, logo highlights)
- **Header Background**: `#ffffff` (Clean white)
- **Top Bar**: `#f8f8f8` (Light grey)
- **Text Color**: `#333333` (Deep grey)
- **Secondary Text**: `#666666` (Medium grey)
- **Accent Orange**: `#ff9900` (Deals, highlights)

### Typography
- **Primary Font**: Inter or System Sans-serif (Clean, modern)
- **Sizes**: 14px (Standard), 12px (Small), 16px (Subheaders), 20px+ (Main titles)

### Spacing & Grid
- **Container**: Max-width `1280px` or `1440px` (standard desktop)
- **Padding**: `16px` on mobile, `24px` on desktop

## Components

### 1. Header (High Fidelity)
- **Top Promo Bar**: Thin bar at the top for site-wide messages.
- **Main Row**:
    - **Logo**: iHerb logo on the left.
    - **Search Bar**: Wide centered input with rounded corners and a green button on the right.
    - **Actions**: Icons for Language/Currency, Account, and Cart (with badge).
- **Navigation Row**:
    - "Shop" button with category icon.
    - Horizontal list of main categories (Supplements, Herbs, Bath, Beauty, Grocery, Baby, Pets).
    - "Brands", "Help", "Deals" links.

### 2. Search Bar
- **Rounded Corners**: ~`4px` or `8px`.
- **Placeholder**: "Search 30,000+ products".
- **Interaction**: Highlight border on focus.

### 3. Navigation Mega-Menu
- **Hover Trigger**: Categories should show a dropdown on hover.
- **Structure**: Multi-column layout for sub-categories.

## Interactions
- **Sticky Header**: Header should remain at the top on scroll.
- **Hover States**: Links turn brand green or underline.
- **Client-side Routing**: Instant transitions between Home and Categories.

## Specific Assets
- **Logo**: SVG or high-res transparent PNG.
- **Icons**: Lucide React (Search, ShoppingCart, User, Globe).

---
*Created by Antigravity for Phase 01*
