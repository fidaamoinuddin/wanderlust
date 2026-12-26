# Wanderlust Final Edition — verification report

## Scope and changes
Built from Wanderlust-Firebase-v6(1).zip. The production Firebase config, per-user project path, shared rules, original package manifest, Windows launcher and local static server are unchanged. No live Firebase data, accounts or rules were accessed or modified; tests use disposable localhost emulators. A matching lockfile was added because the source ZIP had none, using the identical installed package versions from the existing app suite, reconciled via npm in offline package-lock-only mode. The refreshed production bundle contains the original Firebase config and no emulator endpoint.

- Replaced delayed whole-document writes with acknowledged Firestore transactions for saved destinations, custom cities, trips and cancellations. Failed writes don't display successful booking/cancellation; latest records are used for transactional updates. Offline or unavailable data makes the workspace read-only until reconnection.
- Added model validation for real calendar dates, 1–30 nights, room/guest capacity, traveller name, payment method and recalculated price/fee. Duplicate trip IDs, custom city names and repeat cancellations are rejected. The existing bookings/schema and sample prices remain compatible.
- Kept all 111 existing curated destinations and 36 states/UTs, added safer Unicode search and exact short abbreviations, reset sort/filter pagination correctly, and retained custom cities.
- Included simulated refund reference/amount/date in the itinerary display and downloaded text. The original map links and catalogue illustrations are preserved.

## Test results
- Original catalogue regression script passed: 111 destinations, 36 states/UTs, Tamil Nadu/Tamilnadu, aliases, sorted price, unique IDs, and custom destination search.
- 17/17 model tests passed: dates, nights, rates/fees, room/guest validation, three payment methods, duplicate rejection, cancellation/refund, itinerary download text, custom city, Unicode and state aliases.
- 21/21 official Firestore emulator checks passed: verified owner authorization, reject unauthenticated/unverified/cross-account access, denied invalid payload/timestamp/project/deletion, other shared app paths unchanged, two competing custom city writes and double-cancellation transaction. Exactly one of each conflicting operation succeeded.
- Vite production build passed. Non-blocking lucide-react module directive and chunk-size advisories. Prebuilt dependency-free local server passed Chromium login/register/reset navigation, visibility toggle and mobile auth width.
- 7/7 browser workflow groups passed with Chromium 143 and official Auth and Firestore emulators: registration/access gate/verification-code completion; 111 destinations, state aliases, pagination, type and price filters, sorting/reset and save; custom Ballari demo city, map-link URL, saved custom city and Card reservation; invalid date/room rejection and exact quoted fee/total; UPI and Net Banking, itinerary text download, cancellation and refund reference/download; password reset code changed password, re-login retained all 3 reservations and refund/saved/custom city, unsave; theme and mobile navigation without page overflow.

## Limitations
- Live production Firebase access and real verification/reset email delivery were not tested. Auth emulator codes were actually applied and tested, not merely requested. Unsplash image was a deterministic fixture and Maps link URL checked without opening the external service. Real external map availability and imagery are unverified.
- All hotels, rates, ratings and plans are illustrative. No live hotel search, actual room inventory, real payments, refunds or travel bookings. Custom city text is user-supplied, not authoritative location validation. The rules enforce private per-user document access, not trusted business inventory/price enforcement.
- All network disruptions, malformed legacy data, production scaling, operating-system/browser-specific edge cases and every mobile screen size were not exhaustively tested. No fresh npm ci performed this turn; exact already-installed dependency versions were reused and lockfile added. The shipped production build runs without installing npm dependencies.

Test scripts and optional reproduction steps are in verification/ and tests/.
