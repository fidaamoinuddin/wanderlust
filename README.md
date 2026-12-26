# Wanderlust — Travel booking and itinerary

## Run on Windows — no npm installation required
1. Stop any old Wanderlust server (Ctrl+C), extract this ZIP once, and open the inner `wanderlust` folder.
2. Double-click **START.bat**. The prebuilt app opens at http://127.0.0.1:5182. Keep the terminal open (Node.js already installed).
3. Sign in with your existing account. New accounts verify their email first. Internet is required for normal cloud access.

You may copy the extracted files into the existing project folder, choosing Replace. Keep your existing folders and dependencies as a backup; do not delete anything. `npm start` also serves the prebuilt app. Source development on a fresh machine requires `npm ci` once.

The same dedicated Firebase project (fidaa-apps), accounts, user data paths and shared rules are retained. No republish is needed if the v6 rules were already published. Never replace Nexora or CivicFix rules with these.

## One-time Firebase console setup
- Enable Email/Password in Authentication > Sign-in method.
- Create the default Firestore Standard database in production mode, selecting your preferred location once.
- In Firestore > Rules, paste the included firestore.rules and publish it. These rules require a verified email as well as per-user ownership and apply to a dedicated shared demo database only; do not replace rules in NEXORA or elsewhere.
- Check Authentication > Settings > Authorized domains if required for local or deployed sign-in flows. Add localhost or 127.0.0.1 as appropriate, and deployed hostnames only when needed.
- For new accounts, click the emailed verification link, then click "I've verified my email". The live account and real email delivery were not tested during local verification.
- Cloud data is one small document per user per project. This educational app is not suitable for sensitive data or real financial, hiring or booking operations. CareerHub's role switch is a demo, not a trusted recruiter authorization mechanism.

## Edit the React source
Requires Node 20.19+ or 22.12+.
Run in VS Code terminal:
```sh
npm ci
npm run dev
```
Stop with Ctrl+C. Run npm run build to update dist, then npm start to serve it. The Vite environment overrides in .env.example are optional; the supplied public web app config is already in src/common.jsx. Never put service-account credentials in a frontend.

Actual payment services, real inventory, real job posting distribution and back-end authorization for business operations require a trusted server.

## Structure

- `src/App.jsx` — project-specific functionality
- `src/common.jsx` — common components, theme and Firebase session
- `src/base.css` and `src/theme.css` — responsive UI
- `dist/` — prepared runnable application

## Features

Destination cards, filters and sorting, saved destinations, sample package prices, check-in/out validation, rooms and travellers, simulated payment and cancellation, downloadable itineraries, and external Google Maps links. All accommodation names, prices and ratings are illustrative; no live hotel API. Jaipur image: Roberto Reposo / Unsplash (https://unsplash.com/photos/LgQoL6eOdHs); other cards use original CSS landscape illustrations.

Cancelled trips now show simulated refund amount, reference and timestamp in trip history. Legacy cancellations may not have these details.

## City search update (v5)

This complete package includes the city update. No separate patch is needed.
In Explore, type a city (include the country for an unlisted city), then click
"Explore or add custom city". A custom destination has an illustrative stay
price of ₹3,000/night and a generic three-day itinerary. It is saved to your
existing Wanderlust account state; you can save it using its heart button,
open Google Maps, or book and cancel a simulated trip as before.
This does not use a live city or hotel search API. The Google Maps link opens
a separate map search. All payments and refunds remain simulations.

Existing verified accounts and the same Firebase project/data path are retained.

## State-wise search update (v6)

Search by city, state or union territory; for example Tamil Nadu or Tamilnadu
returns Chennai, Ooty, Madurai, Kodaikanal and six more destinations. The
state/UT dropdown can be combined with category, nightly price and sorting.
The catalogue includes curated sample destinations across all 36 Indian states
and union territories. Common alternate city names are searchable. Select
Clear filters to reset Explore. If a city is not in the catalogue, type its
name plus state/country and use the custom city button. Existing custom
destinations, saved IDs, trip history and Firebase paths are unchanged.
All packages, prices and itineraries remain educational examples, not live
inventory or a comprehensive geographic database.


## Final Edition
- Reservations, saved destinations, custom cities and cancellation use acknowledged Firestore transactions. Failed cloud loads leave the workspace read-only until reconnection; the UI no longer reports success before the data is saved.
- Reservation validation checks the date window, 1–30 nights, valid traveller/room capacity, traveller name and payment method. Totals are recomputed from the destination rate and rooms. The original demo 5% fee is rounded to a whole rupee.
- Duplicate custom cities and repeated cancellations are rejected by the app transaction. Search preserves Unicode names and treats short state aliases as complete words. Clear filters also resets sorting and sort changes reset pagination.
- The itinerary view and text download include simulated refund details for cancelled bookings. Existing data and catalogue IDs remain compatible.
- Test findings and limits are recorded in VERIFICATION.md. This is a travel planning/booking simulation only. No live hotel inventory, live prices, payment, refund or travel service.
