# HAVEN / ESTATES 2.0 — Architectural Real Estate Discovery Platform (Demo)

**Tagline:** *Spaces that move you.*  
**Target Market:** Ahmedabad, Gujarat, India

Haven Estates 2.0 is a Swiss-editorial architectural real estate discovery and advisory platform built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript** (zero frameworks, zero build tools, and 100% GitHub Pages subdirectory compatible). Redesigned from the ground up to look like an architectural publication paired with a split-screen spatial discovery engine, it stands completely distinct from generic restaurant or listing templates.

---

## Project Structure

```text
haven-estates/
├── index.html                   # Editorial hero, split-screen spatial explorer, journal, EMI calculator & studio desk
├── property.html                # Architectural property dossier (?id=...) with floor plan schematic & lightbox
├── README.md                    # Documentation, demo disclosures & GitHub Pages deployment guide
├── css/
│   └── style.css                # 2.0 architectural design system (Graphite, Slate, Warm Stone, Soft White, Sage, Copper)
├── js/
│   ├── properties.js            # 12 demo Ahmedabad listings, journal essays, schematic map nodes, floor plan SVG & storage helpers
│   ├── compare.js               # Side-by-side property comparison tray & modal (up to 3 properties)
│   ├── script.js                # Discovery search, Buy/Rent scale guard, schematic map, journal reader, EMI calculator & forms
│   └── property-details.js      # Property dossier renderer, focus-trapped lightbox, WhatsApp CTA & contextual enquiry
└── assets/
    ├── icons/
    │   └── favicon.svg          # Graphite & Copper HAVEN / ESTATES architectural monogram
    └── images/
        ├── hero-luxury-residence.jpg
        ├── about-editorial-interior.jpg
        ├── prop-01.jpg ... prop-12.jpg   # 12 distinct property photographs
        └── gal-01.jpg  ... gal-12.jpg    # 12 secondary interior/exterior photographs
```

---

## Implemented Features

1. **2.0 Architectural Visual System**:
   - Graphite (`#15191D`), Slate (`#252D33`), Warm Stone (`#E8E5DD`), Soft White (`#F5F4EF`), Sage (`#B9C5A3`), Copper (`#C18A58`), and Muted Grey (`#8A918F`) palette paired with `Plus Jakarta Sans` + `Inter`.
   - Sharp `0px` architectural frames, thin exposed hairlines, oversized lightweight numerals, and dark/light band contrast.
2. **Minimal Sticky Architectural Header & Asymmetric Hero**:
   - Transparent-over-hero sticky header (`HAVEN / ESTATES` | `Discover`, `Buy`, `Rent`, `Neighbourhoods` | `Saved Properties`, `List Property`, `Contact`) transitioning on scroll.
   - Magazine-cover asymmetric hero with Ahmedabad coordinates, Collection identifier, *"Spaces that move you."*, vertical scroll cue, and full-bleed photography.
3. **Split-Screen Property Discovery Explorer**:
   - Left pane: 2-column architectural catalogue grid with alternating wide/tall image proportions, compact single-line metadata, Save & Compare controls, Sort (`Newest`, `Price: Low to High`, `Price: High to Low`), Load More pagination (6 → 12), and empty-state recovery.
   - Right pane: Sticky **Illustrative Ahmedabad Schematic Map** with clickable SVG locality nodes showing live filtered listing counts and a dynamic top-match preview card. Mobile (`<= 1024px`) provides a dedicated `Catalogue Results` / `Location Map` view toggle.
   - Strict separation of Sale vs. Rent budget scales (budget selectors disable under `All Listings` and activate separate `₹50 Lac`–`₹10 Cr` / `₹30,000/mo`–`₹3,00,000/mo` ranges for Buy and Rent), plus removable active filter chips.
4. **Ahmedabad Neighbourhood Discovery**:
   - Six dark-Graphite locality monographs (**Bodakdev**, **Satellite**, **Thaltej**, **Prahlad Nagar**, **South Bopal**, **Shela**) with live listing counts and one-click filtering.
5. **Architectural Journal & Reader Modal**:
   - Three sample editorial essays (*The Art of Natural Light*, *Living With Space*, *The New Language of Urban Homes*) rendered in an asymmetric Swiss-editorial layout with an accessible `Escape`-dismissible essay reader modal.
6. **Asymmetric Numbered Advisory Services**:
   - `01 Buying Advisory`, `02 Rental Assistance`, `03 Property Listing`, `04 Consultation`.
7. **Property Comparison (Up to 3 Listings) & Persistent Favourites**:
   - Compare up to 3 listings side by side across Price, Listing Type, Location, Property Type, Bedrooms, Bathrooms, Built-up Area, Furnishing, and Amenities via `localStorage` (`haven_estates_compare_v1`), alongside persistent `localStorage` favourites (`haven_estates_favourites_v1`).
8. **Home Loan & EMI Estimator**:
   - Interactive Indian Rupee reducing-balance EMI calculator with Buy-listing presets, synchronized numeric inputs & sliders, Principal vs. Interest ratio bar, and clear estimate disclaimer.
9. **Architectural Property Dossier (`property.html`)**:
   - Full-width gallery band + focus-trapped **Lightbox** (`Tab`/`Shift+Tab` trap, background `inert`, thumbnail filmstrip, `Home`/`End`/`ArrowLeft`/`ArrowRight`/`Escape`), **Illustrative Conceptual Floor Plan SVG**, specifications grid, amenities, qualitative neighbourhood context, Similar Properties, replaceable demo **WhatsApp** CTA, and **Contextual Property Enquiry** form pre-populated with the active property reference.

---

## Demonstration-Only Disclaimers

- **Fictional Listings & Maps**: All 12 properties, pricing, schematic floor plans, and Ahmedabad schematic map pins are illustrative demonstration data—not live real estate inventory or GPS availability.
- **Journal & Neighbourhoods**: Essays and locality profiles are sample editorial content, with qualitative surroundings rather than fabricated distances or market stats.
- **Placeholder Contact & WhatsApp**: Studio address, phone (`+91 79 4000 0000`), WhatsApp URL (`wa.me/917940000000`), and email (`hello@havenestates-demo.example`) are placeholders.
- **Client-Side Forms & Storage**: All forms validate locally in JavaScript without sending data to a real agency; Favourites and Comparison selections persist only in browser `localStorage`.
- **Photography**: Architectural photographs in `assets/images/` were sourced from Unsplash for demo display and stored locally.

---

## Customization & GitHub Pages Deployment

- **Palette & Typography**: Edit CSS variables inside `:root` at the top of `css/style.css`.
- **Listings, Journal & WhatsApp**: Update `HAVEN_PROPERTIES`, `JOURNAL_STORIES`, `DEMO_WHATSAPP_NUMBER`, and `SITE_BASE_URL` in `js/properties.js`.
- **GitHub Pages**: Push to `main`, enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**. Relative paths ensure full compatibility at `https://<username>.github.io/<repo-name>/`.
