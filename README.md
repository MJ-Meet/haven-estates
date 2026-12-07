<div align="center">

```
╦ ╦╔═╗╦  ╦╔═╗╔╗╔   ╱   ╔═╗╔═╗╔╦╗╔═╗╔╦╗╔═╗╔═╗
╠═╣╠═╣╚╗╔╝║╣ ║║║  ╱    ║╣ ╚═╗ ║ ╠═╣ ║ ║╣ ╚═╗
╩ ╩╩ ╩ ╚╝ ╚═╝╝╚╝ ╱     ╚═╝╚═╝ ╩ ╩ ╩ ╩ ╚═╝╚═╝
```

### *Spaces that move you.*
**Architectural Real Estate Discovery & Advisory Platform — Ahmedabad, Gujarat**

[![Live Showcase](https://img.shields.io/badge/LIVE_ARCHIVE-GITHUB_PAGES-C18A58?style=for-the-badge)](https://mj-meet.github.io/haven-estates/)
[![Stack](https://img.shields.io/badge/STACK-HTML5_%C2%B7_CSS3_%C2%B7_VANILLA_JS-15191D?style=for-the-badge)](#02--architectural-blueprint)
[![Version](https://img.shields.io/badge/EDITION-3.0_SWISS_EDITORIAL-252D33?style=for-the-badge)](#03--curated-platform-experience)
[![Coordinates](https://img.shields.io/badge/23.0225%C2%B0_N-72.5714%C2%B0_E_AHMEDABAD-B9C5A3?style=for-the-badge&labelColor=15191D)](#04--ahmedabad-neighbourhood-monographs)

---

*A high-craft digital portfolio combining the calm visual poise of an architectural print monograph with an interactive property discovery engine, side-by-side residence comparison, schematic locality mapping, and financial EMI modelling.*

</div>

---

## `01` — Design System & Material Palette

Every surface, hairline, and typographic proportion in **HAVEN / ESTATES 3.0** is calibrated around architectural restraint—sharp `0px` frames, exposed grid hairlines, and high-contrast editorial bands.

| Token | Hex | Material Role |
| :--- | :--- | :--- |
| **Graphite** | `#15191D` | Primary dark architectural bands, hero left rail & footer |
| **Deep Slate** | `#252D33` | Elevated dark panels, newsletter strip & structural accents |
| **Warm Stone** | `#E8E5DD` | Featured showcase, journal & EMI estimator ground |
| **Soft White** | `#F5F4EF` | Primary catalogue canvas & bright editorial surfaces |
| **Sage Accent** | `#B9C5A3` | Display headline emphasis & calm natural highlights |
| **Muted Copper** | `#C18A58` | Primary CTAs, active indicators & architectural rule lines |
| **Secondary Grey** | `#858B8D` | Technical metadata, coordinates & captions |

**Typography:** `Plus Jakarta Sans` (Architectural Display & Headings) paired with `Inter` (Technical Body & Tabular Numerals).

---

## `02` — Architectural Blueprint (Project Structure)

Zero frameworks. Zero build steps. Pure **HTML5**, **CSS3**, and **Vanilla JavaScript** engineered with relative paths for effortless GitHub Pages hosting.

```text
haven-estates/
├── index.html                        # Editorial hero, 1+2 featured showcase, split explorer, journal, EMI & studio desk
├── property.html                     # Residence dossier (?id=he-01..he-12), conceptual floor plan SVG & lightbox
├── README.md                         # Monograph documentation, disclosures & deployment guide
│
├── css/
│   └── style.css                     # 3.0 Swiss-editorial design tokens, asymmetric grids & 360px–1920px responsiveness
│
├── js/
│   ├── properties.js                 # 12 demo listings, 6 neighbourhoods, 3 journal essays, testimonials & fallback SVG
│   ├── compare.js                    # Persistent 3-property side-by-side comparison tray & focus-trapped modal
│   ├── script.js                     # Buy/Rent scale separation, schematic map, EMI math, parallax & form validation
│   └── property-details.js           # Dossier renderer, keyboard-accessible lightbox, WhatsApp CTA & contextual enquiry
│
└── assets/
    ├── icons/
    │   └── favicon.svg               # Graphite & Copper architectural monogram
    └── images/
        ├── hero-luxury-residence.jpg # Full-bleed twilight courtyard villa hero
        ├── about-editorial-interior.jpg
        ├── prop-01.jpg ... prop-12.jpg       # 12 primary residence exteriors
        ├── gal-01.jpg  ... gal-12.jpg        # 12 secondary architectural interiors
        ├── area-01.jpg ... area-06.jpg       # 6 distinct Ahmedabad neighbourhood photographs
        └── journal-01.jpg ... journal-03.jpg # 3 architectural journal plates
```

---

## `03` — Curated Platform Experience

- **Asymmetric Magazine Hero** — Coordinates (`23.0225° N · 72.5714° E`), Collection plate tag, `Explore Properties` & `List Your Property` CTAs, and subtle `requestAnimationFrame` scroll parallax (respecting `prefers-reduced-motion`).
- **Featured Residences (`1 + 2` Showcase)** — Editorial split presenting 1 lead residence alongside 2 supporting residences with live Favourite sync and direct Dossier links.
- **Split-Screen Spatial Explorer** — Synchronized **Catalogue Grid** + sticky **Illustrative Ahmedabad Schematic Map**. Includes `Buy` vs. `Rent` budget scale isolation, active removable filter chips, sorting (`Newest`, `Price: Low to High`, `Price: High to Low`), Load More pagination (`6 → 12`), and strict count/empty-state agreement.
- **Side-by-Side Comparison (`Up to 3`)** — Persistent `localStorage` comparison tray and accessible modal comparing Price, Location, Typology, Bedrooms, Bathrooms, Built-up Area, Furnishing, and Amenities.
- **Home Loan & EMI Estimator** — Live Indian Rupee reducing-balance amortization calculator with Buy-listing presets, Principal vs. Interest ratio bar, and dual slider/numeric controls.
- **Residence Dossier (`property.html`)** — Multi-photo gallery mosaic, focus-trapped Lightbox (`Tab` trap, `inert` background, `ArrowLeft`/`ArrowRight`/`Home`/`End`/`Escape`), **Illustrative Conceptual Floor Plan SVG**, Similar Residences, replaceable demo **WhatsApp** CTA, and **Contextual Enquiry Form**.
- **Resilient Image Fallbacks** — Automatic inline architectural SVG fallback binding across all galleries and cards if an image ever fails to load.

---

## `04` — Ahmedabad Neighbourhood Monographs

| Corridor | Architectural Character |
| :--- | :--- |
| **01 · Bodakdev** | Leafy bungalows, courtyard villas & Sindhu Bhavan lifestyle boulevards |
| **02 · Satellite** | Established central residential enclaves & shaded community parks |
| **03 · Thaltej** | Elevated sky penthouses & contemporary independent estates along SG Corridor |
| **04 · Prahlad Nagar** | Grade-A corporate suites, executive studios & landscaped urban avenues |
| **05 · South Bopal** | Planned residential podiums & vehicle-free family courtyards |
| **06 · Shela** | Low-density green groves, lakeside promenades & calm modern rentals |

---

## `05` — Editorial Storytelling, Advisory & Demo Flows

- **Why Haven Estates (`01–04`)** — *Curated Properties*, *Local Market Knowledge*, *Transparent Guidance*, and *Thoughtful Service*.
- **Architectural Journal** — *The Art of Natural Light*, *Living With Space*, and *A New Language of Urban Homes* with an accessible essay reader modal.
- **Sample Client Perspectives** — Clearly labelled fictional buyer, relocating tenant, and seller profiles.
- **Studio Desk & Newsletter Demo** — Client-side validated **List Your Property**, **Advisory Contact**, and **Private Dispatch Newsletter** workflows.

---

## `06` — Demonstration Disclosures

> [!NOTE]
> **Portfolio Demonstration Project:** All 12 property listings (`he-01`–`he-12`), rupee pricing, conceptual floor plans, schematic map nodes, journal essays, testimonials, and studio contact details (`+91 79 4000 0000` · `hello@havenestates-demo.example`) are **fictional demonstration content**. Forms validate strictly in the browser and never transmit personal data externally. Favourites and Compare lists persist locally via `localStorage`.

---

## `07` — Customization & Deployment

1. **Palette & Typography** — Update CSS custom properties in `:root` at the top of [`css/style.css`](css/style.css).
2. **Listings, Journal & WhatsApp** — Edit `HAVEN_PROPERTIES`, `JOURNAL_STORIES`, `TESTIMONIALS`, `DEMO_WHATSAPP_NUMBER`, and `SITE_BASE_URL` in [`js/properties.js`](js/properties.js).
3. **Deploy to GitHub Pages** — Push to `main` and enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.

<div align="center">
  <sub>Designed &amp; engineered as a pure frontend architectural showcase — <strong>HAVEN / ESTATES 3.0</strong></sub>
</div>
