# UNIBUD navigation remix

## Scope
Preserve the existing four primary destinations: Square, Connect, Quad and Chat. Move their shared navigation to the bottom, with safe-area spacing. Keep the existing menu, search, notifications, Bud and all other routes. This is an additive shell change, not a new product taxonomy.

## Implemented on this branch
- Bottom navigation with active-page indication and accessible current-page state.
- Explicit menu button alongside the existing swipe drawer.
- Bud shortcut raised above the bottom bar.
- Existing immersive Bud, welcome and Square Peek exceptions retained.

## Verification pending
- Run typecheck, lint, tests and production build on this branch.
- Check mobile safe areas, keyboard and composer overlap, scroll and swipe behavior, desktop layout, and navigation to each destination.
- Verify all existing routes, authentication and permissions remain unchanged.
- Review CI and preview before merge. No deployment or merge authorized.
