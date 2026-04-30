# Phase 03: Product Discovery (PLP) - Context

**Gathered:** 2026-04-30
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase covers the Product Listing Page (PLP), accessible via the category links in the Navbar. The focus is on providing a functional-looking UI for filtering and sorting products within a specific category.

### Success Criteria
1. A sidebar with multi-category filters (Categories, Brand, Price, Rating) is visible.
2. A sorting toolbar (Best Match, Price Low to High, etc.) is implemented.
3. The product grid updates to a 3 or 4 column layout (to accommodate the sidebar).

</domain>

<decisions>
## Implementation Decisions

### Layout
- **Sidebar (Left)**: Fixed width (~280px) on desktop, collapsible or hidden on mobile.
- **Main Content (Right)**: Grid of products.

### Filter Components
- **Accordion Style**: Use collapsible sections for each filter group.
- **Checkboxes**: Use for Brands and Ratings.
- **Price Range**: Input fields or slider UI.

### Data
- Re-use the mock products from Phase 2, but filtered by the category name in the URL if possible, or just a generic "Supplements" list for the demo.

</decisions>

<canonical_refs>
## Canonical References

### Site Reference
- `https://in.iherb.com/c/supplements` — For PLP layout and sidebar structure.

</canonical_refs>
