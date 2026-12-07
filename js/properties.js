/**
 * HAVEN ESTATES — Demo Property Catalogue & Shared Utilities
 * ---------------------------------------------------------------------------
 * IMPORTANT: All property listings, prices, specifications, and nearby
 * landmarks in this file are FICTIONAL DEMONSTRATION DATA created strictly
 * for portfolio display. They do not represent actual properties available
 * for sale or rent.
 */

(function (global) {
  'use strict';

  var FAVOURITES_KEY = 'haven_estates_favourites_v1';
  var COMPARE_KEY = 'haven_estates_compare_v1';
  var MAX_COMPARE = 3;

  /**
   * Replaceable demo contact configuration.
   * Replace DEMO_WHATSAPP_NUMBER with a live E.164 WhatsApp business number
   * (country code + digits, no '+' or spaces) when deploying for a real client.
   */
  var DEMO_WHATSAPP_NUMBER = '917940000000';
  var SITE_BASE_URL = 'https://mj-meet.github.io/haven-estates/';

  /**
   * 6 illustrative Ahmedabad neighbourhood guides (demo portfolio content).
   * Descriptions are qualitative and do not represent live market metrics.
   */
  var NEIGHBOURHOODS = [
    {
      name: 'Bodakdev',
      tagline: 'Leafy Bungalows & Lifestyle Boulevards',
      description: 'Known in west Ahmedabad for quiet tree-lined lanes, private villas, and easy access to cafés and cultural spaces along Sindhu Bhavan Road.',
      highlights: ['Courtyard Villas', 'Dining & Cafés', 'Quiet Lanes'],
      image: 'assets/images/area-01.jpg'
    },
    {
      name: 'Satellite',
      tagline: 'Established Central Residential Charm',
      description: 'An established residential heartland blending calm apartment communities, shaded neighbourhood parks, and everyday urban convenience.',
      highlights: ['Family Residences', 'Community Parks', 'Central Access'],
      image: 'assets/images/area-02.jpg'
    },
    {
      name: 'Thaltej',
      tagline: 'Elevated Living & Contemporary Estates',
      description: 'Favoured for modern high-rise penthouses and architectural independent homes offering serene west-side connectivity.',
      highlights: ['Sky Penthouses', 'Modern Bungalows', 'SG Corridor'],
      image: 'assets/images/area-03.jpg'
    },
    {
      name: 'Prahlad Nagar',
      tagline: 'Corporate Suites & Urban Workspaces',
      description: 'Ahmedabad’s prominent business corridor pairing Grade-A commercial floorplates with walkable dining and landscaped gardens.',
      highlights: ['Grade-A Offices', 'Corporate Road', 'Executive Suites'],
      image: 'assets/images/area-04.jpg'
    },
    {
      name: 'South Bopal',
      tagline: 'Planned Communities & Open Podiums',
      description: 'A thoughtfully organized residential zone popular with families seeking contemporary apartment layouts and vehicle-free community courts.',
      highlights: ['Podium Living', 'Planned Avenues', 'Family Friendly'],
      image: 'assets/images/area-05.jpg'
    },
    {
      name: 'Shela',
      tagline: 'Calm Green Groves & Emerging Enclaves',
      description: 'A peaceful western pocket prized for low-density green campuses, lakeside promenades, and relaxed modern apartment living.',
      highlights: ['Green Courtyards', 'Calm Enclaves', 'Modern Rentals'],
      image: 'assets/images/area-06.jpg'
    }
  ];

  /**
   * Illustrative Ahmedabad West schematic map coordinates (0..100 SVG coordinate grid).
   * Used strictly for visual discovery navigation — not live GPS or real-time availability.
   */
  var MAP_NODES = [
    { id: 'science-city', label: 'Science City', query: 'Science City', x: 34, y: 20 },
    { id: 'thaltej', label: 'Thaltej', query: 'Thaltej', x: 46, y: 34 },
    { id: 'sbr', label: 'Sindhu Bhavan Rd', query: 'Sindhu Bhavan Road', x: 24, y: 46 },
    { id: 'bodakdev', label: 'Bodakdev', query: 'Bodakdev', x: 48, y: 50 },
    { id: 'satellite', label: 'Satellite', query: 'Satellite', x: 64, y: 60 },
    { id: 'prahlad', label: 'Prahlad Nagar', query: 'Prahlad Nagar', x: 56, y: 74 },
    { id: 'south-bopal', label: 'South Bopal', query: 'South Bopal', x: 26, y: 72 },
    { id: 'shela', label: 'Shela', query: 'Shela', x: 18, y: 86 }
  ];

  /**
   * 3 sample architectural journal essays (editorial demonstration content).
   */
  var JOURNAL_STORIES = [
    {
      id: 'j-01',
      index: '01',
      category: 'Daylight & Orientation',
      title: 'The Art of Natural Light',
      readTime: 'Sample Essay · 3 min read',
      image: 'assets/images/journal-01.jpg',
      imageAlt: 'Sunlit architectural living room with travertine walls and soft morning daylight',
      excerpt: 'How deep overhangs, travertine surfaces, and north-facing courtyards shape calm domestic light in warm western Indian climates.',
      paragraphs: [
        'In Ahmedabad, light is never passive. Across long summers and crisp winter mornings, the orientation of a residence determines whether rooms feel restorative or overheated.',
        'Thoughtful contemporary homes temper glare with cantilevered verandahs, slatted timber screens, and matte natural stone that absorbs brightness without harsh reflection.',
        'Note: This is a fictional editorial essay included to demonstrate how architectural storytelling pairs with property discovery.'
      ]
    },
    {
      id: 'j-02',
      index: '02',
      category: 'Spatial Proportion',
      title: 'Living With Space',
      readTime: 'Sample Essay · 4 min read',
      image: 'assets/images/journal-02.jpg',
      imageAlt: 'Minimalist sunlit interior room with balanced architectural proportions',
      excerpt: 'Why measured circulation, double-height thresholds, and quiet courtyard buffers matter more than raw square footage alone.',
      paragraphs: [
        'Generous living is defined less by excess floor area than by how rooms transition from public gathering zones into private, quiet retreats.',
        'A calm foyer, an uncluttered dining volume, and an operable connection to greenery create an immediate sense of poise—whether inside a city penthouse or an independent bungalow.',
        'Note: Presented as sample architectural commentary for portfolio demonstration purposes.'
      ]
    },
    {
      id: 'j-03',
      index: '03',
      category: 'Contemporary Materiality',
      title: 'A New Language of Urban Homes',
      readTime: 'Sample Essay · 3 min read',
      image: 'assets/images/journal-03.jpg',
      imageAlt: 'Warm contemporary residence interior in natural timber and stone finishes',
      excerpt: 'From planted high-rise balconies to acoustic timber ceilings, West Ahmedabad residences are evolving toward tactile restraint.',
      paragraphs: [
        'Across Thaltej, Bodakdev, and Satellite, contemporary residential design increasingly favours honest materials—honed limestone, brushed bronze, lime plaster, and seasoned teak.',
        'Instead of ornamental excess, clarity of line and connection to sky decks or pocket gardens allow architecture to age gracefully over decades.',
        'Note: Fictional editorial perspective created for the Haven Estates portfolio demonstration.'
      ]
    }
  ];

  /**
   * 3 clearly-labelled fictional sample client perspectives for portfolio demonstration.
   */
  var TESTIMONIALS = [
    {
      id: 't-01',
      label: 'Sample Client Story · Demo',
      quote: 'Every home shortlisted for us matched our brief on daylight, quiet streets, and layout proportion—saving weeks of unfocused viewings.',
      name: 'Rohan & Meera Shah',
      context: 'Fictional Buyer Profile · Bodakdev Bungalow Search'
    },
    {
      id: 't-02',
      label: 'Sample Relocation Story · Demo',
      quote: 'Moving to Ahmedabad from Bengaluru, having transparent neighbourhood context and clear rental comparisons made our transition effortless.',
      name: 'Ananya Deshmukh',
      context: 'Fictional Tenant Profile · Thaltej Residence'
    },
    {
      id: 't-03',
      label: 'Sample Advisory Story · Demo',
      quote: 'Their calm architectural presentation framed our property’s courtyard and natural light thoughtfully for discerning local buyers.',
      name: 'Vikramaditya Patel',
      context: 'Fictional Seller Profile · Satellite Villa Listing'
    }
  ];

  /**
   * 12 unique fictional Ahmedabad demonstration properties.
   * Each listing uses a distinct primary photograph (prop-01.jpg .. prop-12.jpg)
   * and a curated 4-image architectural gallery.
   */
  var HAVEN_PROPERTIES = [
    {
      id: 'he-01',
      title: 'The Courtyard Villa',
      location: 'Bodakdev, Ahmedabad',
      areaTag: 'Bodakdev',
      listingType: 'Buy',
      propertyType: 'Villa',
      price: 64000000,
      priceDisplay: '₹6.40 Cr',
      bedrooms: 5,
      bedroomsLabel: '5 Beds',
      bathrooms: 6,
      areaSqFt: 5200,
      featured: true,
      listedDate: '2026-11-28',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-01.jpg',
      imageAlt: 'Exterior of The Courtyard Villa featuring sandstone facade and plunge pool',
      gallery: [
        {
          src: 'assets/images/prop-01.jpg',
          alt: 'Exterior view of The Courtyard Villa with shaded verandah and plunge pool',
          caption: 'Main courtyard elevation and private plunge pool'
        },
        {
          src: 'assets/images/gal-01.jpg',
          alt: 'Sunlit primary bedroom suite opening to landscaped terrace',
          caption: 'Sunlit primary suite with private balcony outlook'
        },
        {
          src: 'assets/images/gal-02.jpg',
          alt: 'Designer architectural kitchen with fluted oak island and marble counters',
          caption: 'Bespoke kitchen with honed stone island'
        },
        {
          src: 'assets/images/gal-07.jpg',
          alt: 'Private landscaped courtyard garden with mature tropical foliage',
          caption: 'Quiet north-facing garden court'
        }
      ],
      summary: 'A serene five-bedroom courtyard residence defined by natural sandstone walls, shaded verandahs, and a tranquil private plunge pool.',
      description: [
        'Designed around a central planted court in quiet Bodakdev, The Courtyard Villa balances generous entertaining volumes with intimate family retreats. Deep cantilevered overhangs temper the Ahmedabad afternoon sun while drawing natural cross-ventilation through every level.',
        'The ground level unfolds across a formal living lounge, a sculpted stone dining room, and a bespoke kitchen anchored by warm white oak joinery. Sliding architectural glazing connects the interior seamlessly to a private plunge pool and mature frangipani garden.',
        'Upstairs, five en-suite bedrooms enjoy shaded terrace decks, custom walk-in wardrobes, and quiet garden aspects. Presented here as an illustrative flagship residence showcasing modern tropical architecture.'
      ],
      highlights: [
        'Central landscaped courtyard with passive cooling orientation',
        'Private temperature-controlled plunge pool and timber deck',
        'Italian travertine and Burmese teak interior finishes',
        'Private home office, family lounge, and staff quarters',
        'Covered parking for three vehicles with EV charging readiness'
      ],
      amenities: [
        'Private Plunge Pool',
        'Landscaped Courtyard',
        'Home Automation Ready',
        'Solar Rooftop Provision',
        'EV Charging Point',
        'Staff Quarters',
        '24/7 Perimeter Security',
        'Rainwater Harvesting'
      ],
      nearbyLandmarks: [
        { name: 'Sindhu Bhavan Road Dining Corridor (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'SG Highway Business Belt (Sample)', distance: 'Nearby corridor (Illustrative)' },
        { name: 'Bodakdev Garden & Walking Track (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'Leading International School (Sample)', distance: 'Local catchment (Illustrative)' }
      ]
    },
    {
      id: 'he-02',
      title: 'Aurelia Sky Penthouse',
      location: 'Thaltej, Ahmedabad',
      areaTag: 'Thaltej',
      listingType: 'Buy',
      propertyType: 'Penthouse',
      price: 42500000,
      priceDisplay: '₹4.25 Cr',
      bedrooms: 4,
      bedroomsLabel: '4 Beds',
      bathrooms: 5,
      areaSqFt: 4150,
      featured: true,
      listedDate: '2026-11-24',
      furnishing: 'Fully Furnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-02.jpg',
      imageAlt: 'Aurelia Sky Penthouse rooftop terrace overlooking sunset skyline',
      gallery: [
        {
          src: 'assets/images/prop-02.jpg',
          alt: 'Rooftop terrace of Aurelia Sky Penthouse at golden hour',
          caption: 'Private sky terrace and outdoor dining pavilion'
        },
        {
          src: 'assets/images/gal-04.jpg',
          alt: 'Sunset sky-deck lounge with pergola and warm lanterns',
          caption: 'Evening lounge under a timber pergola'
        },
        {
          src: 'assets/images/gal-06.jpg',
          alt: 'Double-height luxury dining room with honed stone table',
          caption: 'Formal dining salon with double-height glazing'
        },
        {
          src: 'assets/images/gal-03.jpg',
          alt: 'Primary bedroom suite with walnut headboard and terrace access',
          caption: 'Primary suite opening to west-facing terrace'
        }
      ],
      summary: 'An elevated four-bedroom sky penthouse crowning a low-density Thaltej tower with wraparound sunset terraces and panoramic views.',
      description: [
        'Occupying the entire top plate of an intimate residential tower in Thaltej, Aurelia Sky Penthouse pairs lofty architectural proportions with effortless indoor-outdoor living.',
        'A private lift lobby opens directly into a sunlit living and dining gallery framed by floor-to-ceiling acoustic glass. The adjoining wraparound sky terrace features a shaded teak pergola, landscaped planters, and ample room for sunset gatherings.',
        'Four quiet bedroom suites, a sculptural kitchen, and dedicated utility spaces ensure complete everyday comfort in a calm, elevated setting.'
      ],
      highlights: [
        'Private elevator foyer with biometric access control',
        '1,250 sq. ft. landscaped wraparound rooftop sky deck',
        'Double-glazed acoustic windows with heat-reflective tint',
        'Custom walnut millwork and concealed VRV climate system',
        'Three reserved basement parking bays'
      ],
      amenities: [
        'Private Sky Terrace',
        'Direct Lift Access',
        'Resident Wellness Studio',
        'Concierge Lobby',
        'VRV Air Conditioning',
        'Power Backup',
        'Visitor Lounge',
        '3 Covered Parking Bays'
      ],
      nearbyLandmarks: [
        { name: 'Thaltej Cross Road Metro Station (Sample)', distance: 'Nearby transit (Illustrative)' },
        { name: 'Acropolis & SG Highway Retail (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Multi-Specialty Medical Centre (Sample)', distance: 'Accessible route (Illustrative)' },
        { name: 'Sardar Patel Ring Road Access (Sample)', distance: 'Direct connector (Illustrative)' }
      ]
    },
    {
      id: 'he-03',
      title: 'Veranda Park Residences',
      location: 'Satellite, Ahmedabad',
      areaTag: 'Satellite',
      listingType: 'Buy',
      propertyType: 'Apartment',
      price: 18500000,
      priceDisplay: '₹1.85 Cr',
      bedrooms: 3,
      bedroomsLabel: '3 Beds',
      bathrooms: 3,
      areaSqFt: 2340,
      featured: true,
      listedDate: '2026-11-19',
      furnishing: 'Unfurnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-03.jpg',
      imageAlt: 'Veranda Park Residences luxury apartment facade with planted balconies',
      gallery: [
        {
          src: 'assets/images/prop-03.jpg',
          alt: 'Exterior architectural facade of Veranda Park Residences',
          caption: 'Cantilevered green balconies in golden hour light'
        },
        {
          src: 'assets/images/gal-08.jpg',
          alt: 'Sunlit apartment living and dining room with wide balcony doors',
          caption: 'Corner living room flooded with natural light'
        },
        {
          src: 'assets/images/gal-02.jpg',
          alt: 'Modern open kitchen with fluted timber cabinetry',
          caption: 'Efficient gourmet kitchen with utility balcony'
        },
        {
          src: 'assets/images/gal-09.jpg',
          alt: 'Minimalist bedroom with warm plaster walls and soft linen',
          caption: 'Quiet secondary bedroom overlooking tree canopy'
        }
      ],
      summary: 'A thoughtfully proportioned three-bedroom corner apartment featuring deep planted verandahs overlooking mature Satellite avenues.',
      description: [
        'Positioned along a tree-lined residential pocket of Satellite, Veranda Park Residences brings the generosity of bungalow verandahs to vertical apartment living.',
        'Only two residences share each floor, providing three-sided daylight and natural airflow throughout the living room, dining alcove, and kitchen. Deep covered balconies act as outdoor living rooms shaded from midday glare.',
        'Ideal for families seeking a refined, low-density residential address close to established schools, parks, and everyday conveniences.'
      ],
      highlights: [
        'Low-density floorplate with only two apartments per level',
        'Deep planted verandah connected to main living area',
        'Three well-proportioned bedrooms with attached baths',
        'Separate dry and wet kitchen utility zones',
        'Quiet tree-canopy views from every primary room'
      ],
      amenities: [
        'Landscaped Central Lawn',
        'Fitness Pavilion',
        'Children’s Play Court',
        '2 Covered Car Parks',
        'CCTV & Video Door Entry',
        'High-Speed Elevators'
      ],
      nearbyLandmarks: [
        { name: 'Jodhpur Cross Road (Sample)', distance: 'Nearby junction (Illustrative)' },
        { name: 'Prahlad Nagar Corporate Hub (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Satellite Community Park (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'Premier CBSE School Campus (Sample)', distance: 'Local catchment (Illustrative)' }
      ]
    },
    {
      id: 'he-04',
      title: 'The Banyan Independent House',
      location: 'Ambli, Bodakdev, Ahmedabad',
      areaTag: 'Bodakdev',
      listingType: 'Buy',
      propertyType: 'Independent House',
      price: 89000000,
      priceDisplay: '₹8.90 Cr',
      bedrooms: 5,
      bedroomsLabel: '5 Beds',
      bathrooms: 6,
      areaSqFt: 6400,
      featured: true,
      listedDate: '2026-11-15',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-04.jpg',
      imageAlt: 'The Banyan Independent House set behind mature shade trees with stone driveway',
      gallery: [
        {
          src: 'assets/images/prop-04.jpg',
          alt: 'Facade and manicured lawn of The Banyan Independent House',
          caption: 'Private gated approach lined with shade trees'
        },
        {
          src: 'assets/images/gal-07.jpg',
          alt: 'Courtyard garden and water reflection terrace',
          caption: 'Expansive private lawn and garden sit-out'
        },
        {
          src: 'assets/images/gal-05.jpg',
          alt: 'Limestone master bathroom with freestanding stone soaking tub',
          caption: 'Spa-inspired primary bath suite'
        },
        {
          src: 'assets/images/gal-06.jpg',
          alt: 'Double-height dining gallery with bespoke lighting',
          caption: 'Formal dining pavilion overlooking the lawn'
        }
      ],
      summary: 'An expansive freehold independent bungalow set within a private tree-canopied plot along the prestigious Ambli-Bopal corridor.',
      description: [
        'Set well back from a tranquil avenue in Ambli, Bodakdev, The Banyan Independent House offers rare privacy across 6,400 sq. ft. of refined architectural space.',
        'Slatted Burma teak screens filter morning light across a double-height entry gallery, leading into formal and informal living rooms that open directly onto an expansive emerald lawn.',
        'Crafted for multi-generational living, the layout includes a ground-floor senior-friendly suite, four upper-level bedrooms, a media lounge, and discrete service quarters.'
      ],
      highlights: [
        'Generous freehold corner plot with mature shade trees',
        'Ground-floor guest and elder-friendly suite',
        'Private landscaped lawn suitable for outdoor receptions',
        'Dedicated media lounge and library study',
        'Four-car sheltered driveway and security pavilion'
      ],
      amenities: [
        'Private Lawn & Gazebo',
        'Home Theatre Room',
        'Modular European Kitchen',
        '4-Car Covered Garage',
        'Solar Water Heating',
        'Security Guard Cabin',
        'Full Generator Backup'
      ],
      nearbyLandmarks: [
        { name: 'Ambli-Bopal Road (Sample)', distance: 'Immediate access (Illustrative)' },
        { name: 'Private Golf & Country Club (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Sindhu Bhavan Road Cafés (Sample)', distance: 'Nearby corridor (Illustrative)' },
        { name: 'SG Highway Junction (Sample)', distance: 'Direct route (Illustrative)' }
      ]
    },
    {
      id: 'he-05',
      title: 'Monolith Executive Suite',
      location: 'Prahlad Nagar, Ahmedabad',
      areaTag: 'Prahlad Nagar',
      listingType: 'Rent',
      propertyType: 'Commercial',
      price: 165000,
      priceDisplay: '₹1,65,000 / mo',
      bedrooms: 0,
      bedroomsLabel: '4 Cabins',
      bathrooms: 2,
      areaSqFt: 2850,
      featured: true,
      listedDate: '2026-11-10',
      furnishing: 'Fully Furnished',
      possession: 'Immediate Lease',
      image: 'assets/images/prop-05.jpg',
      imageAlt: 'Monolith Executive Suite modern glass and limestone commercial tower entrance',
      gallery: [
        {
          src: 'assets/images/prop-05.jpg',
          alt: 'Contemporary glass and stone facade of Monolith Business Centre',
          caption: 'Grade-A commercial tower plaza in Prahlad Nagar'
        },
        {
          src: 'assets/images/gal-10.jpg',
          alt: 'Executive boardroom with oak conference table and glass partitions',
          caption: '12-seat architectural boardroom'
        },
        {
          src: 'assets/images/gal-11.jpg',
          alt: 'Open collaborative workspace with acoustic timber ceiling',
          caption: 'Daylit collaborative studio zone'
        },
        {
          src: 'assets/images/gal-12.jpg',
          alt: 'Minimalist commercial reception lobby in travertine and bronze',
          caption: 'Private visitor reception and waiting lounge'
        }
      ],
      summary: 'A turnkey Grade-A boutique office suite in Prahlad Nagar designed for architecture practices, wealth advisory firms, or executive teams.',
      description: [
        'Positioned in the heart of Prahlad Nagar’s commercial district, Monolith Executive Suite delivers a composed, design-forward workplace ready for immediate occupation.',
        'The 2,850 sq. ft. floorplate accommodates a travertine reception lounge, four acoustically treated glass cabins, a 12-seat boardroom, and 18 open ergonomic workstations bathed in natural north light.',
        'High-capacity server provisioning, central chilled-water HVAC, and three reserved basement parking bays support seamless daily operations.'
      ],
      highlights: [
        'Four private director cabins plus 12-seat conference room',
        'Acoustic timber ceiling and low-glare architectural lighting',
        'Dedicated pantry lounge and server utility room',
        '100% DG power backup and dual-ISP fibre readiness',
        'Three reserved covered parking spaces'
      ],
      amenities: [
        'Central HVAC',
        '24/7 Access & Security',
        'Visitor Concierge Desk',
        '100% Power Backup',
        '3 Reserved Parking Bays',
        'High-Speed Destination Lifts'
      ],
      nearbyLandmarks: [
        { name: 'Prahlad Nagar Corporate Road (Sample)', distance: 'Immediate avenue (Illustrative)' },
        { name: 'SG Highway BRTS Corridor (Sample)', distance: 'Nearby transit (Illustrative)' },
        { name: 'Business Boutique Hotel (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'IIM Road Cultural Hub (Sample)', distance: 'Accessible zone (Illustrative)' }
      ]
    },
    {
      id: 'he-06',
      title: 'Solstice Garden Duplex',
      location: 'Science City, Ahmedabad',
      areaTag: 'Science City',
      listingType: 'Rent',
      propertyType: 'Villa',
      price: 110000,
      priceDisplay: '₹1,10,000 / mo',
      bedrooms: 4,
      bedroomsLabel: '4 Beds',
      bathrooms: 4,
      areaSqFt: 3450,
      featured: true,
      listedDate: '2026-11-05',
      furnishing: 'Fully Furnished',
      possession: 'Immediate Lease',
      image: 'assets/images/prop-06.jpg',
      imageAlt: 'Solstice Garden Duplex modern villa exterior with manicured lawn',
      gallery: [
        {
          src: 'assets/images/prop-06.jpg',
          alt: 'Exterior view of Solstice Garden Duplex with private lawn',
          caption: 'Contemporary concrete-and-timber duplex elevation'
        },
        {
          src: 'assets/images/gal-01.jpg',
          alt: 'Bright minimalist bedroom suite overlooking garden',
          caption: 'Furnished guest bedroom overlooking private garden'
        },
        {
          src: 'assets/images/gal-03.jpg',
          alt: 'Primary bedroom suite with warm timber accents',
          caption: 'Upper-level master suite with balcony'
        },
        {
          src: 'assets/images/gal-05.jpg',
          alt: 'Modern limestone bathroom with natural light',
          caption: 'Clean, contemporary en-suite bath'
        }
      ],
      summary: 'A fully furnished four-bedroom garden duplex available for long-term residential lease within a tranquil gated enclave near Science City.',
      description: [
        'Designed for families or relocating executives seeking calm residential living without compromising urban access, Solstice Garden Duplex offers the footprint and independence of a private home.',
        'Thoughtfully curated furnishings in natural linen, oak, and matte stone create an inviting turnkey atmosphere from day one. The double-height living area looks directly onto an enclosed side garden.',
        'Located inside a quiet, tree-lined gated community with clubhouse facilities, walking loops, and responsive estate management.'
      ],
      highlights: [
        'Turnkey custom furnishings and appliances included',
        'Private fenced side lawn and covered patio deck',
        'Spacious family lounge on the upper landing',
        'Gated community with tree-lined internal streets',
        'Dual shaded car parking bays'
      ],
      amenities: [
        'Gated Community',
        'Clubhouse & Pool Access',
        'Private Garden Deck',
        'Fully Equipped Kitchen',
        '24/7 Security',
        '2 Covered Car Parks'
      ],
      nearbyLandmarks: [
        { name: 'Science City Road Avenue (Sample)', distance: 'Immediate access (Illustrative)' },
        { name: 'Sola Civil & SG Highway (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Zydus Hospital Corridor (Sample)', distance: 'Nearby zone (Illustrative)' },
        { name: 'Sardar Patel Ring Road (Sample)', distance: 'Direct connector (Illustrative)' }
      ]
    },
    {
      id: 'he-07',
      title: 'Canopy Terrace Apartment',
      location: 'South Bopal, Ahmedabad',
      areaTag: 'South Bopal',
      listingType: 'Buy',
      propertyType: 'Apartment',
      price: 9800000,
      priceDisplay: '₹98 Lac',
      bedrooms: 3,
      bedroomsLabel: '3 Beds',
      bathrooms: 3,
      areaSqFt: 1890,
      featured: false,
      listedDate: '2026-10-29',
      furnishing: 'Unfurnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-07.jpg',
      imageAlt: 'Canopy Terrace Apartment warm sandstone exterior and manicured entry court',
      gallery: [
        {
          src: 'assets/images/prop-07.jpg',
          alt: 'Modern apartment facade with warm sand stone cladding',
          caption: 'Warm architectural facade in South Bopal'
        },
        {
          src: 'assets/images/gal-08.jpg',
          alt: 'Open-plan living and dining space with balcony access',
          caption: 'Efficient cross-ventilated living zone'
        },
        {
          src: 'assets/images/gal-09.jpg',
          alt: 'Calm secondary bedroom with minimalist styling',
          caption: 'Bright bedroom with full-height window'
        },
        {
          src: 'assets/images/gal-02.jpg',
          alt: 'Clean modern kitchen counter and storage cabinetry',
          caption: 'Illustrative modular kitchen layout'
        }
      ],
      summary: 'A bright three-bedroom residence in South Bopal featuring an expansive sit-out terrace, thoughtful storage, and calm garden views.',
      description: [
        'Set within one of South Bopal’s well-planned residential neighbourhoods, Canopy Terrace Apartment maximizes usable space with zero wasted corridors.',
        'Wide sliding doors connect the living room to a breezy sit-out deck overlooking landscaped community courts. Every bedroom is proportioned comfortably for full wardrobes and study nooks.',
        'This demonstration listing illustrates accessible contemporary design paired with strong community amenities.'
      ],
      highlights: [
        'Zero-corridor efficient 1,890 sq. ft. floorplan',
        'Overlooks vehicle-free central landscaped podium',
        'Vastu-aligned east-facing entrance',
        'Dedicated wash yard and storage alcove',
        'Two allotted basement parking bays'
      ],
      amenities: [
        'Vehicle-Free Podium Garden',
        'Indoor Games & Library',
        'Gymnasium',
        '2 Basement Parkings',
        'Intercom & CCTV',
        'Solar Common Lighting'
      ],
      nearbyLandmarks: [
        { name: 'Gala Gymkhana Road (Sample)', distance: 'Nearby avenue (Illustrative)' },
        { name: 'Bopal-Ghuma Main Avenue (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'South Bopal Shopping Arcade (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'Ring Road Connectivity (Sample)', distance: 'Direct route (Illustrative)' }
      ]
    },
    {
      id: 'he-08',
      title: 'Serene Grove Residence',
      location: 'Shela, Ahmedabad',
      areaTag: 'Shela',
      listingType: 'Rent',
      propertyType: 'Apartment',
      price: 42000,
      priceDisplay: '₹42,000 / mo',
      bedrooms: 2,
      bedroomsLabel: '2 Beds',
      bathrooms: 2,
      areaSqFt: 1420,
      featured: false,
      listedDate: '2026-10-22',
      furnishing: 'Semi-Furnished',
      possession: 'Immediate Lease',
      image: 'assets/images/prop-08.jpg',
      imageAlt: 'Serene Grove Residence low-rise apartment surrounded by lush green gardens',
      gallery: [
        {
          src: 'assets/images/prop-08.jpg',
          alt: 'Low-rise apartment architecture with landscaped green courtyard',
          caption: 'Green courtyard setting in Shela'
        },
        {
          src: 'assets/images/gal-08.jpg',
          alt: 'Sunlit living room interior with natural finishes',
          caption: 'Airy living and dining lounge'
        },
        {
          src: 'assets/images/gal-09.jpg',
          alt: 'Cozy furnished bedroom with neutral palette',
          caption: 'Calm bedroom with built-in wardrobes'
        },
        {
          src: 'assets/images/gal-05.jpg',
          alt: 'Modern bathroom with clean stone finishes',
          caption: 'Contemporary bath fittings'
        }
      ],
      summary: 'A quiet, semi-furnished two-bedroom apartment surrounded by green walking paths in emerging Shela, ideal for young professionals.',
      description: [
        'Offering a calm retreat away from city traffic, Serene Grove Residence sits inside a leafy low-rise development in Shela.',
        'The residence includes modular kitchen cabinetry, inverter air conditioning in both bedrooms, built-in wardrobes, and a sunny balcony facing mature trees.',
        'Well suited for couples or solo professionals prioritizing clean design, quiet surroundings, and straightforward lease terms.'
      ],
      highlights: [
        'Fitted modular kitchen, wardrobes, and AC units',
        'Balcony overlooking central green grove',
        'Low-density building with quiet neighbours',
        'Dedicated covered car and two-wheeler parking',
        'Walking track and community reading lounge'
      ],
      amenities: [
        'Landscaped Walking Track',
        'Community Lounge',
        'Covered Parking',
        '24/7 Security',
        'Power Backup for Common Areas',
        'Rainwater Harvesting'
      ],
      nearbyLandmarks: [
        { name: 'Club O7 Road (Sample)', distance: 'Nearby corridor (Illustrative)' },
        { name: 'Shela Lake Park (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'Shantipura Circle (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'South Bopal Retail Hub (Sample)', distance: 'Accessible zone (Illustrative)' }
      ]
    },
    {
      id: 'he-09',
      title: 'The Limestone Bungalow',
      location: 'Thaltej, Ahmedabad',
      areaTag: 'Thaltej',
      listingType: 'Buy',
      propertyType: 'Independent House',
      price: 51500000,
      priceDisplay: '₹5.15 Cr',
      bedrooms: 4,
      bedroomsLabel: '4 Beds',
      bathrooms: 4,
      areaSqFt: 4300,
      featured: false,
      listedDate: '2026-10-16',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-09.jpg',
      imageAlt: 'The Limestone Bungalow exterior with vertical wooden louvers and water feature',
      gallery: [
        {
          src: 'assets/images/prop-09.jpg',
          alt: 'Evening facade of The Limestone Bungalow with warm architectural glow',
          caption: 'Limestone facade and vertical timber privacy louvers'
        },
        {
          src: 'assets/images/gal-07.jpg',
          alt: 'Courtyard garden and quiet reflection basin',
          caption: 'Tranquil rear courtyard garden'
        },
        {
          src: 'assets/images/gal-01.jpg',
          alt: 'Minimalist sunlit suite overlooking outdoor terrace',
          caption: 'Spacious upper-level bedroom suite'
        },
        {
          src: 'assets/images/gal-06.jpg',
          alt: 'Refined dining space with natural stone table',
          caption: 'Sunlit dining pavilion'
        }
      ],
      summary: 'An architectural four-bedroom limestone bungalow in Thaltej distinguished by vertical teak louvers and a tranquil courtyard entrance.',
      description: [
        'Tucked inside a peaceful residential lane in Thaltej, The Limestone Bungalow is defined by honest natural materials—honed Kota and limestone slabs, slatted cedar screens, and lime-washed plaster.',
        'A shallow entry reflection court cools incoming breezes before opening into an airy drawing room and adjacent dining conservatory.',
        'Four spacious bedrooms, a shaded terrace baradari, and private driveway parking deliver timeless independent living.'
      ],
      highlights: [
        'Honed natural limestone facade with architectural louvers',
        'Entrance reflection water feature for micro-climate cooling',
        'Four large en-suite bedrooms across two levels',
        'Shaded upper terrace pavilion for evening gatherings',
        'Private residential lane with controlled gated access'
      ],
      amenities: [
        'Courtyard Water Feature',
        'Private Terrace Pavilion',
        'Home Office Study',
        '2 Covered + 2 Open Parkings',
        'Solar Inverter Provision',
        'CCTV Perimeter Coverage'
      ],
      nearbyLandmarks: [
        { name: 'Hebatpur Road Avenue (Sample)', distance: 'Nearby avenue (Illustrative)' },
        { name: 'Thaltej Lake Promenade (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'SG Highway Business District (Sample)', distance: 'Accessible corridor (Illustrative)' },
        { name: 'Sterling & Zydus Corridor (Sample)', distance: 'Local zone (Illustrative)' }
      ]
    },
    {
      id: 'he-10',
      title: 'Horizon Corner Penthouse',
      location: 'Sindhu Bhavan Road, Ahmedabad',
      areaTag: 'Bodakdev',
      listingType: 'Rent',
      propertyType: 'Penthouse',
      price: 185000,
      priceDisplay: '₹1,85,000 / mo',
      bedrooms: 4,
      bedroomsLabel: '4 Beds',
      bathrooms: 4,
      areaSqFt: 3900,
      featured: false,
      listedDate: '2026-10-10',
      furnishing: 'Fully Furnished',
      possession: 'Immediate Lease',
      image: 'assets/images/prop-10.jpg',
      imageAlt: 'Horizon Corner Penthouse double-height glass living pavilion opening to skyline deck',
      gallery: [
        {
          src: 'assets/images/prop-10.jpg',
          alt: 'Twilight view of Horizon Corner Penthouse glass pavilion and deck',
          caption: 'Double-height living pavilion opening to sky deck'
        },
        {
          src: 'assets/images/gal-04.jpg',
          alt: 'Wraparound rooftop terrace lounge at dusk',
          caption: 'Expansive skyline lounge terrace'
        },
        {
          src: 'assets/images/gal-03.jpg',
          alt: 'Primary bedroom suite with sheer linen curtains',
          caption: 'Corner primary suite with skyline view'
        },
        {
          src: 'assets/images/gal-05.jpg',
          alt: 'Freestanding soaking tub in limestone master bath',
          caption: 'Luxury limestone master bathroom'
        }
      ],
      summary: 'A corner duplex penthouse for executive lease off Sindhu Bhavan Road, featuring double-height glazing and a private skyline deck.',
      description: [
        'Rising above Ahmedabad’s premier lifestyle boulevard, Horizon Corner Penthouse offers an impressive sense of space and quiet elevation.',
        'The lower level features a dramatic double-height living room, designer show kitchen, and guest bedroom, while the upper level houses the primary suite, two family bedrooms, and an open sky lounge.',
        'Tailored for corporate executives or design-conscious families seeking flexible furnished luxury.'
      ],
      highlights: [
        'Double-height corner glass facade with panoramic views',
        'Private sky deck equipped with outdoor lounge seating',
        'Designer furnishings, curated art, and integrated sound',
        'Dedicated service entrance and staff room',
        'Three covered basement parking slots'
      ],
      amenities: [
        'Private Skyline Deck',
        'Resident Club & Pool',
        'Private Lift Lobby',
        'Central Air Conditioning',
        '3 Covered Car Parks',
        'Concierge Services'
      ],
      nearbyLandmarks: [
        { name: 'Sindhu Bhavan Boulevard (Sample)', distance: 'Immediate avenue (Illustrative)' },
        { name: 'Ambli Garden Circle (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Bodakdev Cultural Centre (Sample)', distance: 'Nearby zone (Illustrative)' },
        { name: 'SG Highway Access (Sample)', distance: 'Direct connector (Illustrative)' }
      ]
    },
    {
      id: 'he-11',
      title: 'Atelier Corporate Floor',
      location: 'Prahlad Nagar, Ahmedabad',
      areaTag: 'Prahlad Nagar',
      listingType: 'Buy',
      propertyType: 'Commercial',
      price: 31000000,
      priceDisplay: '₹3.10 Cr',
      bedrooms: 0,
      bedroomsLabel: 'Executive Floor',
      bathrooms: 3,
      areaSqFt: 3600,
      featured: false,
      listedDate: '2026-10-04',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      image: 'assets/images/prop-11.jpg',
      imageAlt: 'Atelier Corporate Floor modern commercial workspace with timber ceiling and panoramic windows',
      gallery: [
        {
          src: 'assets/images/prop-11.jpg',
          alt: 'Panoramic daylight-filled corporate workspace in Prahlad Nagar',
          caption: 'Column-free 3,600 sq. ft. executive office floorplate'
        },
        {
          src: 'assets/images/gal-12.jpg',
          alt: 'Travertine corporate reception area',
          caption: 'Welcoming reception and client gallery'
        },
        {
          src: 'assets/images/gal-10.jpg',
          alt: 'Private boardroom with oak conference table',
          caption: 'Glass-enclosed executive meeting suite'
        },
        {
          src: 'assets/images/gal-11.jpg',
          alt: 'Open studio bays with warm timber accents',
          caption: 'Flexible studio configuration'
        }
      ],
      summary: 'A full-floor Grade-A commercial ownership opportunity in Prahlad Nagar with panoramic glazing and column-free flexibility.',
      description: [
        'Designed for forward-looking enterprises seeking permanent headquarters ownership, Atelier Corporate Floor occupies an entire corner level in a boutique Prahlad Nagar business tower.',
        'The 3,600 sq. ft. column-free span allows seamless configuration for executive suites, studio bays, or client-facing advisory lounges, complemented by warm timber acoustic ceilings and high floor-to-slab clearance.',
        'Four reserved basement parking bays and high-efficiency facade glazing deliver low long-term operating costs.'
      ],
      highlights: [
        'Column-free 3,600 sq. ft. contiguous commercial floorplate',
        '3.8-metre floor-to-slab height with acoustic baffles',
        'Separate executive, staff, and visitor washroom cores',
        'Four dedicated covered parking bays',
        'LEED-inspired double-glazed solar control facade'
      ],
      amenities: [
        'Full Floor Ownership',
        'High-Speed Elevators',
        '100% Power Backup',
        '4 Reserved Parkings',
        'Fire & Life Safety Certified',
        '24/7 Managed Security'
      ],
      nearbyLandmarks: [
        { name: '100 Feet Anand Nagar Road (Sample)', distance: 'Immediate corridor (Illustrative)' },
        { name: 'Prahlad Nagar Garden (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'SG Highway Expressway (Sample)', distance: 'Nearby junction (Illustrative)' },
        { name: 'Vastrapur Commercial Zone (Sample)', distance: 'Short drive (Illustrative)' }
      ]
    },
    {
      id: 'he-12',
      title: 'Marigold Courtyard Home',
      location: 'Satellite, Ahmedabad',
      areaTag: 'Satellite',
      listingType: 'Rent',
      propertyType: 'Independent House',
      price: 78000,
      priceDisplay: '₹78,000 / mo',
      bedrooms: 3,
      bedroomsLabel: '3 Beds',
      bathrooms: 3,
      areaSqFt: 2650,
      featured: false,
      listedDate: '2026-09-27',
      furnishing: 'Semi-Furnished',
      possession: 'Immediate Lease',
      image: 'assets/images/prop-12.jpg',
      imageAlt: 'Marigold Courtyard Home warm sand plaster house with arched shaded verandah',
      gallery: [
        {
          src: 'assets/images/prop-12.jpg',
          alt: 'Warm sand-toned exterior of Marigold Courtyard Home with verandah',
          caption: 'Shaded front verandah and private garden wall'
        },
        {
          src: 'assets/images/gal-07.jpg',
          alt: 'Leafy private garden courtyard',
          caption: 'Private rear garden and outdoor sit-out'
        },
        {
          src: 'assets/images/gal-06.jpg',
          alt: 'Warm dining area with sunlit windows',
          caption: 'Inviting dining room adjoining kitchen'
        },
        {
          src: 'assets/images/gal-09.jpg',
          alt: 'Quiet bedroom suite with warm timber finishes',
          caption: 'Restful primary bedroom'
        }
      ],
      summary: 'A warm, character-rich three-bedroom independent courtyard residence for lease in a peaceful pocket of Satellite.',
      description: [
        'Blending contemporary comfort with classic Ahmedabad courtyard proportions, Marigold Courtyard Home offers rare ground-level ease in central Satellite.',
        'An arched shaded verandah welcomes visitors into a sunlit living hall, dining room, and three calm bedrooms arranged for cross-ventilation and privacy.',
        'Complete with a fenced courtyard garden, covered porch parking, and proximity to parks, markets, and transit links.'
      ],
      highlights: [
        'Independent ground-plus-one layout with private gate',
        'Shaded front verandah and private rear garden court',
        'Semi-furnished with wardrobes, kitchen fittings, and ACs',
        'Quiet tree-lined residential street in central Satellite',
        'Covered porch parking for two cars'
      ],
      amenities: [
        'Private Garden Court',
        'Shaded Verandah',
        'Covered Porch Parking',
        'Modular Kitchen',
        'Solar Water Heater',
        'Pet-Friendly Yard'
      ],
      nearbyLandmarks: [
        { name: 'Ramdev Nagar Cross Road (Sample)', distance: 'Nearby junction (Illustrative)' },
        { name: 'ISRO Colony Green Belt (Sample)', distance: 'Walking area (Illustrative)' },
        { name: 'Shivranjani BRTS Station (Sample)', distance: 'Short drive (Illustrative)' },
        { name: 'Vastrapur Lake Park (Sample)', distance: 'Accessible zone (Illustrative)' }
      ]
    }
  ];

  /**
   * Format an integer rupee amount using Indian numbering (Lakhs / Crores or monthly).
   */
  function formatINR(amount, listingType) {
    var num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return 'Price on Request';

    if (listingType === 'Rent') {
      return '₹' + num.toLocaleString('en-IN') + ' / mo';
    }
    if (num >= 10000000) {
      return '₹' + (num / 10000000).toFixed(2) + ' Cr';
    }
    if (num >= 100000) {
      var lac = num / 100000;
      return '₹' + (Number.isInteger(lac) ? lac : lac.toFixed(1)) + ' Lac';
    }
    return '₹' + num.toLocaleString('en-IN');
  }

  function formatExactINR(amount) {
    var num = Math.round(Number(amount));
    if (!Number.isFinite(num) || num < 0) return '₹0';
    return '₹' + num.toLocaleString('en-IN');
  }

  function buildWhatsAppUrl(property) {
    var msg = 'Hello Haven Estates (Demo), I would like to enquire about "' +
      property.title + '" in ' + property.location +
      ' (' + (property.priceDisplay || formatINR(property.price, property.listingType)) + '). [Demo Enquiry]';
    return 'https://wa.me/' + DEMO_WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  function getPropertyById(id) {
    if (!id) return null;
    for (var i = 0; i < HAVEN_PROPERTIES.length; i++) {
      if (HAVEN_PROPERTIES[i].id === id) return HAVEN_PROPERTIES[i];
    }
    return null;
  }

  function getUniqueLocations() {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < HAVEN_PROPERTIES.length; i++) {
      var tag = HAVEN_PROPERTIES[i].areaTag;
      if (!seen[tag]) {
        seen[tag] = true;
        out.push(tag);
      }
    }
    return out;
  }

  function getFavourites() {
    try {
      var raw = global.localStorage.getItem(FAVOURITES_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavourites(ids) {
    try {
      global.localStorage.setItem(FAVOURITES_KEY, JSON.stringify(ids));
    } catch (e) {
      // Fail gracefully if storage is restricted
    }
  }

  function isFavourite(id) {
    return getFavourites().indexOf(id) !== -1;
  }

  function toggleFavourite(id) {
    var favs = getFavourites();
    var idx = favs.indexOf(id);
    var active;
    if (idx === -1) {
      favs.push(id);
      active = true;
    } else {
      favs.splice(idx, 1);
      active = false;
    }
    saveFavourites(favs);
    return { active: active, favourites: favs };
  }

  function getCompareList() {
    try {
      var raw = global.localStorage.getItem(COMPARE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) {
        return Boolean(getPropertyById(id));
      }).slice(0, MAX_COMPARE);
    } catch (e) {
      return [];
    }
  }

  function saveCompareList(ids) {
    try {
      global.localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
    } catch (e) {
      // Fail gracefully if storage is restricted
    }
  }

  function isCompared(id) {
    return getCompareList().indexOf(id) !== -1;
  }

  function toggleCompare(id) {
    var list = getCompareList();
    var idx = list.indexOf(id);
    if (idx !== -1) {
      list.splice(idx, 1);
      saveCompareList(list);
      return { active: false, limitReached: false, list: list };
    }
    if (list.length >= MAX_COMPARE) {
      return { active: false, limitReached: true, list: list };
    }
    list.push(id);
    saveCompareList(list);
    return { active: true, limitReached: false, list: list };
  }

  function removeFromCompare(id) {
    var list = getCompareList().filter(function (item) { return item !== id; });
    saveCompareList(list);
    return list;
  }

  function clearCompare() {
    saveCompareList([]);
    return [];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Redesigned 2.0 Architectural Catalogue Card with alternating proportions.
   */
  function renderPropertyCard(property, options) {
    var opts = options || {};
    var detailBase = opts.detailBase || 'property.html';
    var idx = typeof opts.index === 'number' ? opts.index : 0;
    var ratioClass = (idx % 4 === 1 || idx % 4 === 2) ? 'property-item--tall' : 'property-item--wide';
    var saved = isFavourite(property.id);
    var compared = isCompared(property.id);
    var detailUrl = detailBase + '?id=' + encodeURIComponent(property.id);
    var priceText = property.priceDisplay || formatINR(property.price, property.listingType);
    var bedsText = property.bedrooms > 0 ? property.bedrooms + ' Bed' : (property.bedroomsLabel || 'Commercial');

    return (
      '<article class="property-card ' + ratioClass + '" data-property-id="' + escapeHtml(property.id) + '">' +
        '<div class="property-card__media">' +
          '<a href="' + detailUrl + '" class="property-card__image-link" aria-label="View architectural dossier for ' + escapeHtml(property.title) + '">' +
            '<img src="' + escapeHtml(property.image) + '" alt="' + escapeHtml(property.imageAlt) + '" loading="lazy" decoding="async" width="600" height="400">' +
          '</a>' +
          '<div class="property-card__badges">' +
            '<span class="badge badge--' + property.listingType.toLowerCase() + '">' + escapeHtml(property.listingType) + '</span>' +
            (property.featured ? '<span class="badge badge--featured">Curated</span>' : '') +
          '</div>' +
          '<div class="property-card__floating-actions">' +
            '<button type="button" class="icon-ctrl fav-btn' + (saved ? ' is-active' : '') + '" ' +
              'data-fav-id="' + escapeHtml(property.id) + '" ' +
              'aria-pressed="' + (saved ? 'true' : 'false') + '" ' +
              'aria-label="' + (saved ? 'Remove ' : 'Save ') + escapeHtml(property.title) + ' from favourites">' +
              '<svg class="icon-heart" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
                '<path d="M12 21s-6.716-4.35-9.193-8.19C.987 9.99 2.094 6.2 5.44 5.21c2.09-.62 4.356.16 5.718 1.84.316.39.566.79.842 1.15.276-.36.526-.76.842-1.15 1.362-1.68 3.628-2.46 5.718-1.84 3.346.99 4.453 4.78 2.633 7.6C18.716 16.65 12 21 12 21z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' +
              '</svg>' +
            '</button>' +
            '<button type="button" class="icon-ctrl compare-icon-btn' + (compared ? ' is-active' : '') + '" ' +
              'data-compare-id="' + escapeHtml(property.id) + '" ' +
              'aria-pressed="' + (compared ? 'true' : 'false') + '" ' +
              'aria-label="' + (compared ? 'Remove ' : 'Add ') + escapeHtml(property.title) + ' to comparison" ' +
              'title="' + (compared ? 'Remove from compare' : 'Compare property') + '">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
                '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>' +
              '</svg>' +
              '<span class="sr-only">' + (compared ? 'Compared' : 'Compare') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="property-card__body">' +
          '<div class="property-card__head-row">' +
            '<span class="property-card__type">' + escapeHtml(property.propertyType) + ' · Demo</span>' +
            '<div class="property-card__price">' + escapeHtml(priceText) + '</div>' +
          '</div>' +
          '<h3 class="property-card__title">' +
            '<a href="' + detailUrl + '">' + escapeHtml(property.title) + '</a>' +
          '</h3>' +
          '<p class="property-card__location">' + escapeHtml(property.location) + '</p>' +
          '<div class="property-card__foot-row">' +
            '<span class="property-card__specs-inline">' +
              escapeHtml(bedsText) + ' · ' +
              escapeHtml(String(property.bathrooms)) + ' Bath · ' +
              escapeHtml(property.areaSqFt.toLocaleString('en-IN')) + ' sq ft' +
            '</span>' +
            '<a href="' + detailUrl + '" class="property-card__dossier-link">' +
              '<span>View Dossier</span>' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                '<path d="M5 12h14m-6-6 6 6-6 6"/>' +
              '</svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /**
   * Generates a clean architectural schematic floor plan SVG placeholder tailored by property type.
   */
  function renderFloorPlanSvg(property) {
    var isCommercial = property.propertyType === 'Commercial';
    var zone1 = isCommercial ? 'RECEPTION GALLERY' : 'LIVING PAVILION';
    var zone2 = isCommercial ? 'BOARDROOM 12-SEAT' : 'DINING & KITCHEN';
    var zone3 = isCommercial ? 'DIRECTOR CABINS (04)' : (property.bedrooms >= 4 ? 'PRIMARY & FAMILY SUITES' : 'BEDROOM SUITES');
    var zone4 = isCommercial ? 'OPEN STUDIO BAY' : 'COURTYARD / VERANDAH';

    return (
      '<svg class="floorplan-svg" viewBox="0 0 680 340" role="img" aria-label="Illustrative conceptual floor plan schematic for ' + escapeHtml(property.title) + '">' +
        '<rect x="1" y="1" width="678" height="338" fill="#FAF9F4" stroke="#15191D" stroke-width="1.2"/>' +
        '<g stroke="#D9D4CA" stroke-width="0.6" stroke-dasharray="3 3">' +
          '<line x1="170" y1="24" x2="170" y2="316"/><line x1="340" y1="24" x2="340" y2="316"/><line x1="510" y1="24" x2="510" y2="316"/>' +
          '<line x1="24" y1="115" x2="656" y2="115"/><line x1="24" y1="225" x2="656" y2="225"/>' +
        '</g>' +
        '<rect x="34" y="34" width="612" height="272" fill="none" stroke="#15191D" stroke-width="2.2"/>' +
        '<line x1="248" y1="34" x2="248" y2="205" stroke="#15191D" stroke-width="1.6"/>' +
        '<line x1="454" y1="34" x2="454" y2="306" stroke="#15191D" stroke-width="1.6"/>' +
        '<line x1="34" y1="205" x2="454" y2="205" stroke="#15191D" stroke-width="1.6"/>' +
        '<rect x="468" y="48" width="164" height="244" fill="#E8E5DD" stroke="#C18A58" stroke-width="1.2" stroke-dasharray="5 3"/>' +
        '<text x="141" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#15191D" letter-spacing="1">' + zone1 + '</text>' +
        '<text x="351" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#15191D" letter-spacing="1">' + zone2 + '</text>' +
        '<text x="244" y="258" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#15191D" letter-spacing="1">' + zone3 + '</text>' +
        '<text x="550" y="168" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#252D33" letter-spacing="1">' + zone4 + '</text>' +
        '<text x="550" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#8A918F">' + escapeHtml(property.areaSqFt.toLocaleString('en-IN')) + ' SQ FT CONCEPT</text>' +
        '<g transform="translate(612,56)">' +
          '<circle cx="0" cy="0" r="14" fill="none" stroke="#15191D" stroke-width="1"/>' +
          '<path d="M0 -10 L4 5 L0 2 L-4 5 Z" fill="#C18A58"/>' +
          '<text x="0" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" fill="#15191D">N</text>' +
        '</g>' +
      '</svg>'
    );
  }

  var FALLBACK_SVG_URI =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">' +
      '<rect width="1200" height="800" fill="#E8E5DD"/>' +
      '<rect x="72" y="72" width="1056" height="656" fill="none" stroke="#C18A58" stroke-width="2"/>' +
      '<text x="600" y="388" text-anchor="middle" font-family="sans-serif" font-size="28" letter-spacing="6" fill="#252D33">HAVEN ESTATES</text>' +
      '<text x="600" y="428" text-anchor="middle" font-family="sans-serif" font-size="16" letter-spacing="3" fill="#858B8D">ARCHITECTURAL IMAGE UNAVAILABLE</text>' +
      '</svg>'
    );

  function bindImageFallbacks(root) {
    var scope = root || document;
    var images = scope.querySelectorAll('img');
    images.forEach(function (img) {
      if (img.dataset.fallbackBound === 'true') return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied === 'true') return;
        img.dataset.fallbackApplied = 'true';
        img.src = FALLBACK_SVG_URI;
      });
      if (img.complete && img.naturalWidth === 0 && img.dataset.fallbackApplied !== 'true') {
        img.dataset.fallbackApplied = 'true';
        img.src = FALLBACK_SVG_URI;
      }
    });
  }

  global.HAVEN_PROPERTIES = HAVEN_PROPERTIES;
  global.HavenData = {
    properties: HAVEN_PROPERTIES,
    neighbourhoods: NEIGHBOURHOODS,
    mapNodes: MAP_NODES,
    journalStories: JOURNAL_STORIES,
    testimonials: TESTIMONIALS,
    DEMO_WHATSAPP_NUMBER: DEMO_WHATSAPP_NUMBER,
    SITE_BASE_URL: SITE_BASE_URL,
    MAX_COMPARE: MAX_COMPARE,
    formatINR: formatINR,
    formatExactINR: formatExactINR,
    buildWhatsAppUrl: buildWhatsAppUrl,
    getPropertyById: getPropertyById,
    getUniqueLocations: getUniqueLocations,
    getFavourites: getFavourites,
    isFavourite: isFavourite,
    toggleFavourite: toggleFavourite,
    getCompareList: getCompareList,
    isCompared: isCompared,
    toggleCompare: toggleCompare,
    removeFromCompare: removeFromCompare,
    clearCompare: clearCompare,
    renderPropertyCard: renderPropertyCard,
    renderFloorPlanSvg: renderFloorPlanSvg,
    bindImageFallbacks: bindImageFallbacks,
    escapeHtml: escapeHtml
  };
})(window);
