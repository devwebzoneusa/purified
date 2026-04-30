# Phase 01: Foundation & Header - Context

**Gathered:** 2026-04-30
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase establishes the project foundation and delivers the most visible brand element: the Header. We are building a high-fidelity visual clone of iHerb's navigation and search experience using Next.js and Tailwind CSS.

### Success Criteria
1. Next.js app is running with Tailwind CSS configured.
2. Header looks near-identical to iHerb (logo, search UI, utility links).
3. Multi-level navigation menu is functional (structural only).
4. Client-side routing between placeholder pages is working.

</domain>

<decisions>
## Implementation Decisions

### Tech Stack
- **Framework**: Next.js 15+ (App Router).
- **Styling**: Tailwind CSS (Vanilla CSS for custom iHerb specific patterns if needed).
- **Icons**: Lucide React or similar for UI icons (Search, Cart, User).
- **State Management**: React `useState`/`useContext` for the Cart (not needed yet in Phase 1 but plan for it).

### Design Tokens
- **Primary Color**: iHerb Green (`#4d8a00` or similar - check site).
- **Secondary Color**: iHerb Orange/Yellow for accents.
- **Typography**: Sans-serif (Inter or similar modern font).

### Header Structure
- **Top Bar**: Promo messages / Language selector.
- **Main Header**: Logo, Search bar (centered), User links (Sign in, Orders), Cart icon.
- **Navigation Bar**: Categories (Supplements, Herbs, Bath, etc.) with mega-menu dropdowns.

### Placeholder Pages
- `app/page.tsx` (Homepage)
- `app/c/[category]/page.tsx` (PLP)
- `app/p/[id]/page.tsx` (PDP)
- `app/cart/page.tsx` (Cart)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Site Reference
- `https://in.iherb.com/` — The target for visual cloning.

### Project Docs
- `.planning/PROJECT.md` — Project goals and constraints.
- `.planning/REQUIREMENTS.md` — List of v1 requirements.

</canonical_refs>

<specifics>
## Specific Ideas

- Use a high-quality iHerb logo (SVG preferred).
- The search bar should have the green search button on the right.
- The "Shop by Category" menu should feel snappy and well-structured.

</specifics>

<deferred>
## Deferred Ideas

- Actual backend search functionality.
- Real user authentication.
- Order history tracking.

</deferred>

---

*Phase: 01-foundation-header*
*Context gathered: 2026-04-30 via initial project brief*
