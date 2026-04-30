# Phase 04: Selection & Cart (PDP) - Context

**Gathered:** 2026-04-30
**Status:** Ready for planning

<domain>
## Phase Boundary

This is the final phase of the demo. It covers the individual product experience and the transition to the shopping cart. We are implementing the PDP and a functional (local) cart system.

### Success Criteria
1. PDP is visually rich with image gallery, product info, and sidebar buying controls.
2. "Add to Cart" successfully adds items to a global state.
3. The Cart page correctly lists items, allows quantity updates/removal, and calculates the total.

</domain>

<decisions>
## Implementation Decisions

### PDP Layout
- **Left Column**: High-res image gallery with thumbnails.
- **Middle Column**: Product title, ratings, brand info, and short description.
- **Right Column (Sidebar)**: Price, shipping info, "Add to Cart", and "Buy Now" buttons.

### Cart State
- Use a `CartContext` in `src/context/CartContext.tsx` to manage the items.
- Persist cart to `localStorage` so it survives refreshes.
- Update the Header cart icon badge in real-time.

</decisions>

<canonical_refs>
## Canonical References

### Site Reference
- `https://in.iherb.com/pr/now-foods-omega-3-100-fish-gelatin-softgels/18158` — For PDP layout and sidebar logic.

</canonical_refs>
