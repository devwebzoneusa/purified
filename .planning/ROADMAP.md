# Roadmap: iHerb Clone Demo

## Overview

This roadmap outlines the journey to build a high-fidelity, visually-accurate demo of iHerb using Next.js and Tailwind CSS. We prioritize the core visual elements (Header and Homepage) to deliver a polished "first impression" demo quickly, before expanding to the product browsing and selection flow.

## Phases

- [x] **Phase 1: Foundation & Header** - Core project setup and high-fidelity Header recreation.
- [ ] **Phase 2: Homepage Experience** - Implementation of hero banners and product sections.
- [ ] **Phase 3: Product Discovery (PLP)** - Product Listing Page with filters and grid.
- [ ] **Phase 4: Selection & Cart (PDP)** - Product Detail Page and local cart state.

## Phase Details

### Phase 1: Foundation & Header
**Goal**: Establish the technical foundation and deliver the most critical UI component: the Header.
**Depends on**: Nothing
**Requirements**: CORE-01, CORE-02, NAV-01, NAV-02, NAV-03
**Success Criteria**:
  1. Next.js app is running with Tailwind CSS configured.
  2. Header looks near-identical to iHerb (logo, search UI, utility links).
  3. Multi-level navigation menu is functional (structural only).
  4. Client-side routing between placeholder pages is working.
**Plans**: 2 plans

Plans:
- [x] 01-01: Project scaffolding and global design tokens.
- [x] 01-02: High-fidelity Header and Navigation implementation.

### Phase 2: Homepage Experience
**Goal**: Complete the "front door" of the demo with iHerb's signature homepage sections.
**Depends on**: Phase 1
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04
**Success Criteria**:
  1. Hero carousel section mirrors iHerb's promotional style.
  2. "Trending Now" and "Best Sellers" grids are visually complete.
  3. Footer and promotional banners are in place.
**Plans**: 2 plans

Plans:
- [ ] 02-01: Hero banner and promotional sections.
- [ ] 02-02: Product grids (Trending/Best Sellers) and Footer.

### Phase 3: Product Discovery (PLP)
**Goal**: Implement the browsing experience for categories.
**Depends on**: Phase 1
**Requirements**: PLP-01, PLP-02, PLP-03
**Success Criteria**:
  1. Sidebar filters (Categories, Price, Brand) look authentic.
  2. Product grid displays mock data with correct styling (price, ratings, badges).
  3. Sorting and pagination UI is present.
**Plans**: 1 plan

Plans:
- [ ] 03-01: PLP layout, filters sidebar, and product grid.

### Phase 4: Selection & Cart (PDP)
**Goal**: Enable product viewing and basic "Add to Cart" functionality.
**Depends on**: Phase 3
**Requirements**: PDP-01, PDP-02, PDP-03, CART-01, CART-02
**Success Criteria**:
  1. PDP displays rich product info (images, description, specs).
  2. "Add to Cart" updates local state.
  3. Cart UI (drawer or page) correctly summarizes selected items.
**Plans**: 2 plans

Plans:
- [ ] 04-01: PDP layout and image gallery.
- [ ] 04-02: Cart state management and Summary UI.

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Header | 2/2 | Complete | 2026-04-30 |
| 2. Homepage Experience | 2/2 | Complete | 2026-04-30 |
| 3. Product Discovery (PLP) | 1/1 | Complete | 2026-04-30 |
| 4. Selection & Cart (PDP) | 2/2 | Complete | 2026-04-30 |

---
*Roadmap defined: 2026-04-30*
*Last updated: 2026-04-30 after initial definition*
