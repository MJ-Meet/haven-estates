# HAVEN ESTATES — Architectural Real Estate Agency Website (Portfolio Demo)

**Tagline:** *Find a place that feels like home.*  
**Target Market:** Ahmedabad, Gujarat, India

Haven Estates is a responsive, commercial-grade static real estate agency website built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript** (no frameworks, no build step, and zero backend dependencies). Designed as a freelancing portfolio piece, it demonstrates an editorial luxury-architecture aesthetic alongside functional property search, filtering, sorting, favourites persistence, interactive photo galleries, and client-side form validation.

---

## Project Structure

```text
haven-estates/
├── index.html                   # Main landing & property catalogue page
├── property.html                # Dynamic property detail & gallery view (?id=...)
├── README.md                    # Documentation, demo disclosures & deployment guide
├── css/
│   └── style.css                # Complete design system, responsive grids & lightbox
├── js/
│   ├── properties.js            # 12 demo Ahmedabad listings, INR formatting, neighbourhoods & storage helpers
│   ├── compare.js               # Side-by-side property comparison tray & modal (up to 3 properties)
│   ├── script.js                # Homepage search, active chips, EMI calculator, neighbourhoods & forms
│   └── property-details.js      # Property detail renderer, focus-trapped lightbox, WhatsApp & enquiry form
└── assets/
    ├── icons/
    │   └── favicon.svg          # Custom architectural monogram favicon
    └── images/
        ├── hero-luxury-residence.jpg
        ├── about-editorial-interior.jpg
        ├── prop-01.jpg ... prop-12.jpg   # 12 distinct property card images
        └── gal-01.jpg  ... gal-12.jpg    # 12 secondary architectural interior/exterior images
```

---

## Implemented Features

1. **Brand & Editorial UI System**: Deep Navy (`#172A35`), Warm White (`#FAF9F6`), Sand (`#E9E2D6`), and Muted Gold (`#B69A65`) palette paired with Google Fonts (`Playfair Display` + `DM Sans`).
2. **Announcement Bar & Sticky Navigation**: Compact announcement bar with consultation CTA, sticky header with scroll elevation, active section highlighting via Intersection Observer, saved-properties counter badge, and accessible mobile hamburger menu.
3. **Full-Width Architectural Hero**: Editorial typography, entrance animations (respecting `prefers-reduced-motion`), dual CTAs, and trust strip.
4. **Functional Property Search & Multi-Criteria Filtering**:
   - Location keyword search with Ahmedabad neighbourhood suggestions (`datalist`).
   - Transaction mode tabs (`All Listings`, `Buy`, `Rent`) synced with dropdown & quick pills.
   - Strict separation of Sale vs. Rent budgets (budget selectors disable automatically under `All Listings` so sale prices and monthly rents are never miscompared; separate `₹50 Lac`–`₹10 Cr` and `₹30,000/mo`–`₹3,00,000/mo` ranges activate for Buy and Rent).
   - Property type (`Apartment`, `Villa`, `Independent House`, `Penthouse`, `Commercial`) and bedroom configuration filters.
   - Removable active filter chips bar, one-click reset, live results counter (`aria-live="polite"`), and an actionable empty state showing active criteria.
5. **Featured & Complete Catalogue**:
   - 6 Featured flagship properties + 12 unique Ahmedabad demonstration listings across Bodakdev, Thaltej, Satellite, Prahlad Nagar, South Bopal, Shela, Science City, and Sindhu Bhavan Road.
   - Zero repeated primary property images across all 12 listings.
   - Sorting (`Newest`, `Price: Low to High`, `Price: High to Low`) and `Load More Properties` pagination.
6. **Property Comparison (Up to 3 Listings)**:
   - Compare button on every property card and detail page synced via `localStorage` (`haven_estates_compare_v1`).
   - Floating comparison tray + keyboard-accessible comparison modal comparing Price, Listing Type, Location, Property Type, Bedrooms, Bathrooms, Built-up Area, Furnishing, and Amenities side-by-side with one-click removal.
7. **Ahmedabad Neighbourhood Explorer**:
   - Six illustrative neighbourhood guides (Bodakdev, Satellite, Thaltej, Prahlad Nagar, South Bopal, Shela) with live demo listing counts and one-click filtering into the main catalogue.
8. **Home Loan & Mortgage EMI Calculator**:
   - Interactive Indian Rupee EMI calculator with Buy-listing presets, synchronized inputs & sliders (Property Price, Down Payment in ₹ and %, Annual Interest Rate, Loan Duration), Principal vs. Interest proportion bar, and explicit illustrative-estimate disclaimer.
9. **Persistent Favourites (`localStorage`)**: Save/unsave properties across Featured, All Properties, and Property Detail views, persisted under `haven_estates_favourites_v1`.
10. **Dynamic Property Details (`property.html?id=he-01` .. `he-12`)**:
    - Breadcrumb & `Back to All Properties` navigation.
    - 4-photo architectural gallery with full-screen **Lightbox Modal** featuring focus trapping (`Tab`/`Shift+Tab`), background `inert` state, thumbnail filmstrip, `Home`/`End`/`ArrowLeft`/`ArrowRight`/`Escape` support, and focus restoration.
    - Prominent **WhatsApp Enquiry CTA** (using a replaceable placeholder demo number) alongside an interactive Visit Mode / Time Slot enquiry form, EMI deep link, and 3 scored Similar Properties.
11. **Agency Storytelling & Forms**:
    - *Why Choose Haven Estates* (4 pillars), *About Us*, *Services* (4 interactive advisory cards), and *Testimonials* (fictional demonstration perspectives).
    - *List Your Property* (8-field validated owner form) and *Contact & Enquiry* (5-field validated enquiry form with dynamically populated property selector).
12. **SEO, Accessibility & Performance**: Semantic landmarks, skip-to-content link, visible `:focus-visible` outlines, lazy-loaded `decoding="async"` images, canonical links, absolute Open Graph & Twitter Card metadata (`https://mj-meet.github.io/haven-estates/`), truthful demo JSON-LD, and dynamic footer copyright year + Back-to-Top button.

---

## Demonstration-Only Disclaimers

Because this is a **static frontend portfolio project**:

- **Fictional Listings**: All 12 properties, prices, square footages, and nearby landmarks are fictional sample data and do not represent live real estate inventory.
- **Sample Testimonials**: Client quotes in the *Thoughtful Experiences* section are illustrative demo content, not verified customer reviews.
- **Placeholder Agency Contact & WhatsApp**: The office address, phone number (`+91 79 4000 0000`), WhatsApp link (`wa.me/917940000000`), email (`hello@havenestates-demo.example`), and social links are placeholders.
- **Illustrative Neighbourhoods & Calculator**: Neighbourhood guides and the Home Loan EMI Calculator provide qualitative sample context and mathematical planning estimates—not live market valuations or bank loan offers.
- **Client-Side Forms**: *List Your Property*, *Contact*, and *Property Enquiry* forms perform full client-side validation and render confirmation previews without transmitting data to a backend or real estate agent.
- **Browser Storage Only**: Saved favourites are stored locally in the visitor’s browser via `localStorage` rather than a database.
- **Photography Credit**: All local architectural and interior photographs in `assets/images/` were sourced from Unsplash for demonstration display and stored locally for offline/GitHub Pages reliability.

---

## Customization Instructions

- **Brand Palette & Fonts**: Update CSS custom properties inside `:root` at the top of `css/style.css` (`--color-navy`, `--color-warm-white`, `--color-sand`, `--color-gold`, `--font-serif`, `--font-sans`).
- **Properties & Pricing**: Edit, add, or remove objects inside the `HAVEN_PROPERTIES` array in `js/properties.js`. Each item expects a unique `id`, `image`, and `gallery` array.
- **Photography**: Replace any `.jpg` file inside `assets/images/` while preserving filenames (or update the corresponding `image` / `gallery` paths in `js/properties.js`).
- **WhatsApp & Site Base URL**: Update `DEMO_WHATSAPP_NUMBER` and `SITE_BASE_URL` at the top of `js/properties.js` (and Open Graph URLs in `index.html` / `property.html` if deploying to a different domain).

---

## GitHub Pages Deployment

All CSS, JS, page links, and image assets use relative paths (`css/style.css`, `js/properties.js`, `assets/images/...`, `property.html?id=...`), making the project compatible with both user sites (`https://<username>.github.io/`) and repository subpaths (`https://<username>.github.io/<repo-name>/`).

1. Create a new GitHub repository (for example, `haven-estates`).
2. Push all files from this folder (`index.html`, `property.html`, `README.md`, `css/`, `js/`, `assets/`) to the `main` branch.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish, then open the generated URL (`https://<username>.github.io/<repo-name>/`).
