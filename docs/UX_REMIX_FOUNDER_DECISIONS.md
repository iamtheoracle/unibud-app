# Founder-approved UX remix
## Permanent navigation
Square, Connect, Quad, Chat remain the four primary destinations. Do not replace them with utility navigation. Preserve visual identity and existing functionality.
## Connected spaces
- Bud: combine Bud and Board under the public name Bud. Preserve course-owned syllabuses and classroom functionality; AI access remains permission-scoped.
- The Quarter: combine The Quarter and Flow under The Quarter. Preserve both sets of capabilities.
- The Fixer: combine Concierge and Fixer under The Fixer. Preserve distinct service coordination and support/matching permissions, consent and safeguarding; do not give AI unrestricted access.
- Lync: inside Chat, with a chat streak after three days of qualifying conversation. Preserve chat privacy; do not expose message content to unrelated services.
- Riff: retained; remix placement requires founder approval. Do not remove or silently rename.
## Boundaries
One connected world. Distinct spaces. Clear boundaries. Preserve SouLync adult eligibility and consent. Oracle Arc remains separate; no implicit access to private data or authority to act.
## Implementation gates
1. Inventory existing routes, data, permissions and tests before moving entry points.
2. Add compatible entry points; retain existing URLs and data, with no destructive migration.
3. Enforce server-side authorization, profile ownership and consent. Do not trust client roles or IDs.
4. Validate streak rules against server-authoritative events and user privacy; do not infer streaks from client activity.
5. Test mobile safe areas, keyboard overlap, accessibility, user and admin authorization, and lifecycle/audit.
6. Run real PostgreSQL migrations and CI; report actual evidence. No merge or deploy without approval.
## Status
This document records decisions, not completed implementation. Existing PR #18 covers navigation only. Remaining remixes and streak integration require implementation and verification. No deployment authorized.
