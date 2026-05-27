# DECISIONS.md

## Accordion over Tabs

For the below-fold product details section I chose an accordion over a tab bar.

Tabs would have worked fine on desktop — the three panels fit comfortably in a tab strip and nothing wraps. But on mobile, a tab bar with three items starts to feel cramped, and it introduces a fixed-height panel that forces awkward scrolling within the content area. An accordion collapses cleanly to a vertical list of toggle headings, which maps naturally to how people scroll through a mobile product page. The interaction is also more forgiving — you can have two panels open at once if you want (though I defaulted to opening just the first), whereas tabs enforce an exclusive selection that can feel rigid for supplementary content that users might want to compare.

The one trade-off is that accordions have slightly higher cognitive overhead than tabs — users have to click to discover what's inside rather than seeing all panel labels at a glance. I decided that was acceptable here because the three panel names (Description, Specifications, Reviews) are self-evident enough that nobody needs to see all three before choosing.

## Context API + useReducer vs. Zustand

I went with React's built-in Context API and useReducer for global cart state rather than a third-party library like Zustand or Jotai.

For this project scope — one page, one piece of shared state, no computed derived state, no async middleware — Context + useReducer is genuinely the right tool. It has zero bundle overhead, the reducer pattern makes cart mutations predictable and easy to test in isolation, and a future developer reading the code doesn't need to know a library API to understand what's happening.

Zustand would have been the alternative I considered most seriously. Its selector-based subscriptions avoid re-renders in consumers that don't care about the changed slice of state. For a cart with many consumers spread across a large app, that matters. Here there are two consumers (ProductInfo adds to cart, CartBadge reads the count), so the render performance argument doesn't hold. If this grew into a multi-page app with a full cart drawer and order summary, I'd migrate to Zustand at that point.

## What I'd clean up with more time

- The gallery currently duplicates the single API image four times. With a real product API I'd wire in multiple image angles and add a proper lightbox for mobile.
- The variant data (colours, sizes, stock levels) lives in a static local file. In production this would come from the same product API response or a separate inventory endpoint.
- The zoom implementation uses a CSS background-position trick. A proper zoom lens overlay with a separate enlarged view pane would be a meaningful UX improvement on larger screens.
- I'd add React.lazy and Suspense boundaries around the ProductDetails accordion since it's below the fold and not needed for the initial paint.
- Error boundaries are missing — an unhandled render error would currently take down the whole page.
