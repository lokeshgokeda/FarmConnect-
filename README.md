# FarmConnect (frontend demo)

A static, frontend-only demo of an agricultural machinery rental marketplace. Farmers search and book machines, owners manage listings and requests, operators answer job requests.

**Everything is simulated.** All people, machines, prices, reviews, bookings, earnings and messages are fictional demo data kept in your browser's `localStorage`. No server, payment, SMS, identity check or real owner is involved.

## Tech
HTML5, CSS3 and vanilla JavaScript only. No build step, frameworks, API keys, external fonts or CDN. Category photos load from Wikimedia through the Wikipedia API (cached 7 days); local SVGs are the fallback. Navigation uses `#/hash` routes, so direct links and refresh work on GitHub Pages without rewrites.

## Folder structure
```
index.html              app shell (loads all scripts)
404.html                self-contained "page not found"
assets/css/styles.css   design system, light + dark theme
assets/js/data.js       reference data, deterministic demo seed, pricing function
assets/js/storage.js    localStorage layer, central DB, demo session
assets/js/ui.js         escaping, icons, forms, modal, toast, event delegation
assets/js/app.js        router, header/footer, theme, favourites, compare
assets/js/marketplace.js home, search/filter/sort, machine details
assets/js/bookings.js   booking flow, status changes, cancellation, reviews
assets/js/dashboard.js  farmer, owner and operator dashboards, listing editor
assets/js/account.js    demo login/register, profile, notifications, messages
assets/js/pages.js      compare, help, contact, about, legal, admin tools
assets/images/          local SVG illustrations, logo, favicon
```

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit `http://localhost:8000/`.

## Deploy to GitHub Pages
1. Create a new GitHub repository (for example `farmconnect`).
2. Upload the **contents** of this folder so `index.html` sits at the repository root (on the website: Add file → Upload files, drag everything in, Commit).
3. Open **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then Save.
4. Wait about a minute. Your site is at `https://USERNAME.github.io/REPOSITORY/`.

**Updating:** edit or re-upload changed files on the same branch and commit. Pages redeploys in a minute or two. Hard-refresh your browser (or clear site data) if you still see the old version.

All paths are relative, so the site works under the `/REPOSITORY/` subpath.

## Testing each role
Use **Log in → Quick demo login**, or the Profile page's *Switch demo role*.

| Role | Try |
|---|---|
| Farmer (Ravi Teja) | Marketplace → machine → Request booking (try a past date, blocked date, negative amount) → confirmation reference → My bookings → Cancel. Save favourites, compare up to 3 machines, review a completed job. |
| Owner (Suresh Naidu) | Booking requests → Accept / Reject. Mark `FC-DEMO-0009` completed (the other confirmed job is in the future, so it is refused). Add, edit, preview and remove a listing (with photo). Block dates in Availability. See simulated earnings. |
| Operator (Venkatesh Kumar) | Job requests → Accept / Decline. Edit profile and skills. |
| Anyone | Messages (demo), Notifications (read/unread), Contact form, dark mode, mobile menu. |
| Admin tools | Footer → Demo data tools: inspect collections, download JSON, **Reset demo data**. |

Log in as the farmer, book a machine owned by Suresh (for example the Shaktiman rotavator), switch to the owner, accept it, switch back: the status matches on every screen.

## Known limitations
- Demo login is **not** authentication. Only a salted password hash is kept in the browser, and anyone can edit localStorage. The admin screen is not secure.
- Data lives per browser and per device. Clearing site data or using private mode loses it. Nothing syncs between users, so a farmer's booking cannot reach an owner on another device.
- Uploaded listing photos are resized and kept in IndexedDB; localStorage is the fallback if IndexedDB is unavailable.
- Machine photos are representative, not the exact listed model.
- Cost estimates are indicative: a flat demo 2% service fee, no taxes, no payment.
- Search is text-matching on village/district/state, not distance-based.

## Simulated now, needs a backend later
Accounts and real authentication (OTP/SMS), password handling, payments and payouts, owner and operator verification, real notifications (SMS/email/push), shared database and cross-user booking, live messaging, image storage, geolocation/distance search, reviews tied to verified jobs, analytics and real earnings, secure admin with audit log, and legal policies reviewed by a lawyer.

## v3 additions
- **Use my location** on the search page shows straight-line distance from approximate village centres and sorts by nearest. Needs HTTPS or localhost.
- **Print receipt** appears on the booking confirmation and booking details.
- **Offline:** installable app with a service worker (network first). Wikimedia photos fall back to drawings offline. Add new files to the list in `sw.js`.

## Languages
English, Telugu and Hindi switcher in the header. Strings live in `assets/js/i18n.js`; anything not listed shows in English.

## v5-v9 interface
Glass design, floating navbars, motion (off with reduced motion) and accessibility rules are appended at the end of `assets/css/styles.css`, in version order.

## Logins and dashboards
Tabs for farmer, owner, operator and admin; demo password `demo1234`. Charts are in `assets/js/charts.js`. Demo only, not real security.


## Latest changes (cache farmconnect-v27)
- Booking date step has an availability calendar with month navigation.
- Uploaded photos moved to IndexedDB; existing ones migrate automatically.
- Larger touch targets, contrast fixes, dialog focus trap.
- ux.js and extras.js merged into the page modules (delete the old files from your repository).
- Wider Telugu and Hindi coverage. Some English remains, and the wording needs a native speaker's review.
- photo-check.html shows the online category photos. They have not been verified.

## v28 (languages)
- More Telugu and Hindi: home text, dates, cost lines, common form errors and booking dialog.
- Machine names in the generated dropdowns are no longer translated.
- Still to check: admin data tools, listing editor, some mixed lines, and other places where typed text matches a dictionary word. Needs a native speaker's review.

## Test status (v28)
- Automated: main pages for each role and login at 360, 768 and 1440px, three languages, both themes: no sideways scroll or script errors. Offline reload and service worker update passed.
- Not fully covered: contrast on glass and gradient backgrounds, full keyboard journeys, real devices, online photos.
- Category photos: open photo-check.html on the live site and note any wrong categories.

## v29 (Phase 1, partial)
- Dashboard tabs, dashboard titles, price units and some dialogs translated.
- Typed text is now left untranslated outside navigation and legends.
- Open: listing editor form, some admin tools. Needs native speaker review.

## v30
- Booking details show the next step.
- Admin can import a downloaded JSON backup (replaces all demo data).
- Search already had price, date, operator filters and distance sorting; Book again already existed.
- Open: distance limit filter, mobile loading speed, wrong category photos.

## v31 (Phase 1)
- Telugu and Hindi for the listing editor, its form errors and the reset dialog.
- Checked dictionary words typed as listing name, brand, description and village.
- Not checked: every toast and dialog, other input fields, native speaker wording.

## v32 (Phase 2)
- Backup import stores photos in IndexedDB, so large backups fit. Old data and photos are kept if saving fails.
- Tested with ~7.5 MB of placeholder photo data, a truncated file and a simulated full localStorage.

## v33 (Phase 3)
- Maximum distance filter (straight-line, from a sample village or your location).
- Smaller online photos on narrow screens and slow connections; saved copy shown after 3 s on slow networks.

## v34 (Phase 4)
- Solid bottom navigation and a stronger pending badge for contrast.
- Checked at 360 and 768px: sample Tab stops and three dialogs.
- Phase 5 (category photos) waits for the list of wrong categories.
