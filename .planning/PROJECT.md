# iHerb Clone Demo

## What This Is

A focused, visually-accurate demo version of the iHerb e-commerce platform. It showcases the core shopping journey—from discovery on the homepage to browsing products and viewing details—with a high-fidelity UI that mirrors the actual iHerb experience.

## Core Value

Provide a high-fidelity, visually-accurate representation of the iHerb user experience with smooth navigation across key shopping pages.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **Homepage**: Implement hero banners and product sections (Trending, Best Sellers) mirroring iHerb's layout.
- [ ] **Header**: High-fidelity recreation of logo, search bar (UI), and navigation menus.
- [ ] **Product Listing Page (PLP)**: Product grid with a functional-looking filter sidebar.
- [ ] **Product Detail Page (PDP)**: Detailed product view with description, pricing, and "Add to Cart" functionality.
- [ ] **Cart**: Simple local state management to add and remove items with a basic UI.
- [ ] **Navigation**: Smooth client-side routing between all pages using Next.js App Router.
- [ ] **Visual Consistency**: Strict adherence to iHerb's branding (colors, typography, spacing).

### Out of Scope

- **Checkout Flow**: Excluded to keep the demo focused on browsing and selection.
- **Authentication/Accounts**: No login, sign-up, or profile management needed for this demo.
- **Order Management**: No backend tracking of orders or history.
- **Real Search/Filters Backend**: Search and filters are UI-focused/mocked to avoid overengineering.
- **Real API/Database**: Using static JSON data for products to ensure fast, zero-setup performance.

## Context

The goal is a lightweight, fast, and visually polished demo that "feels" like the real site without the complexity of a full production backend. It serves as a structural and visual prototype.

## Constraints

- **Tech Stack**: Next.js (App Router) + Tailwind CSS — for fast UI development and modern architecture.
- **Data Source**: Static/Mock JSON — ensure no external database dependencies for simplicity.
- **Timeline**: Rapid development focus on high-impact visual components.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js App Router | Modern, standard for React-based web apps with excellent routing. | — Pending |
| Tailwind CSS | Speed of development for complex, custom UIs like iHerb. | — Pending |
| Static JSON Data | Simplifies the demo and ensures it runs anywhere without setup. | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-30 after initialization*
