import { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'window-cleaning',
    slug: 'window-cleaning',
    number: '01',
    title: 'Interior & Exterior Window Cleaning',
    shortTitle: 'Window Cleaning',
    category: 'glass',
    categoryLabel: 'Glass & Windows',
    shortDescription:
      'Streak-free interior and exterior glass cleaning for single-storey homes, multi-level residences, and commercial storefronts across Perth.',
    heroDescription:
      'Spotless residential and commercial glass cleaning tailored to Perth conditions — removing coastal salt residue, fine dust, and smudges with precision.',
    detailedDescription: [
      'Perth homes and commercial buildings face year-round exposure to coastal sea breeze, fine red dust, and intense UV light that makes streaks immediately visible. Bluebird Windows & Maintenance delivers methodical interior and exterior window cleaning designed for architectural glass, sliding doors, louvres, and multi-storey facades.',
      'Depending on access and pane height, we combine traditional hand-squeegee detailing with pure-water fed pole systems so frames, sills, and edges are left clean without soapy residue attracting new dust.',
    ],
    benefits: [
      'Maximises natural daylight and frames outdoor views clearly',
      'Removes corrosive coastal salt mist and airborne grime from frames',
      'Pure-water rinse option dries spot-free on upper-storey exterior panes',
      'Careful interior protection for timber floors, carpets, and furnishings',
    ],
    includedScope: [
      'Exterior and/or interior glass panes cleaned edge to edge',
      'Window frames and exterior sills wiped down',
      'Cobweb removal around exterior window reveals',
      'Sliding glass doors, French doors, and entry sidelights',
    ],
    idealFor: [
      'Single and double-storey Perth homes',
      'Coastal properties in Cottesloe, Scarborough, and City Beach',
      'Commercial offices, showrooms, and strata common areas',
      'Pre-sale or end-of-lease property presentation',
    ],
    image: '/images/technician-window-cleaning.png',
    imageAlt: 'Bluebird window technician cleaning exterior architectural glass with a squeegee',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Can you clean double-storey or hard-to-reach exterior windows?',
        answer:
          'Yes. We use extended reach pure-water pole systems alongside safe ladder access where required, allowing us to clean upper-level glazing cleanly from ground or secure vantage points.',
      },
      {
        question: 'Do I need to be home during the clean?',
        answer:
          'For exterior-only window cleaning, we only require clear side-gate access and pets secured indoors. For interior and exterior cleans, we coordinate a confirmed arrival window with you in advance.',
      },
      {
        question: 'How often should Perth homes schedule window cleaning?',
        answer:
          'Coastal Perth suburbs typically benefit from cleaning every 3 to 4 months due to salt spray, while inland suburbs generally schedule every 6 months.',
      },
    ],
    seoTitle: 'Interior & Exterior Window Cleaning Perth | Bluebird Windows & Maintenance',
    seoDescription:
      'Streak-free interior and exterior window cleaning for Perth homes and businesses. Request a free quotation from Bluebird Windows & Maintenance.',
  },
  {
    id: 'pressure-cleaning',
    slug: 'pressure-cleaning',
    number: '02',
    title: 'Pressure Cleaning',
    shortTitle: 'Pressure Cleaning',
    category: 'exterior',
    categoryLabel: 'Exterior Surfaces',
    shortDescription:
      'Controlled high-pressure washing for driveways, limestone paving, alfresco patios, pathways, and exterior brickwork.',
    heroDescription:
      'Restore weathered driveways, pool surrounds, and limestone paving safely using calibrated commercial pressure equipment.',
    detailedDescription: [
      'Driveways, exposed aggregate, limestone blocks, and shaded alfresco tiles accumulate tyre marks, leaf tannins, algae, and winter moss that turn outdoor areas slippery and tired.',
      'We calibrate pressure and rotary surface cleaner passes to suit each substrate — lifting embedded grime from concrete and paving without etching softer Perth limestone or disturbing joint sand unnecessarily.',
    ],
    benefits: [
      'Restores natural stone, concrete, and brick colour evenly without striping',
      'Removes slippery algae and moss from walkways and pool surrounds',
      'Lifts weathered dirt around entries, garages, and outdoor entertaining areas',
      'Prepares exterior surfaces cleanly prior to sealing or property sale',
    ],
    includedScope: [
      'Rotary surface cleaning for driveways, pathways, and courtyards',
      'Detail lance rinsing along kerbs, edges, and garden borders',
      'Alfresco entertaining areas and patio pavers',
      'Exterior boundary walls and limestone retaining features',
    ],
    idealFor: [
      'Exposed aggregate and liquid limestone driveways',
      'Brick-paved pathways and alfresco dining areas',
      'Commercial forecourts, entry walkways, and shopfronts',
    ],
    image: '/images/service-pressure-cleaning.jpg',
    imageAlt: 'Technician pressure-washing a modern Perth exposed aggregate driveway with a rotary cleaner',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Is high-pressure cleaning safe for Perth limestone and brick paving?',
        answer:
          'Yes, when pressure and nozzle distance are properly controlled. We adjust PSI settings and use flat-surface rotary heads to avoid scarring softer limestone or blowing out paving sand.',
      },
      {
        question: 'Do you use our property water tap?',
        answer:
          'Yes, commercial pressure washers connect to a standard outdoor garden tap with adequate mains flow. Let us know in your quote notes if water access is restricted.',
      },
    ],
    seoTitle: 'Pressure Cleaning Perth | Driveways & Paving | Bluebird Windows & Maintenance',
    seoDescription:
      'Professional pressure cleaning for Perth driveways, limestone paving, alfresco areas, and commercial walkways. Request your free quote today.',
  },
  {
    id: 'gutter-cleaning',
    slug: 'gutter-cleaning',
    number: '03',
    title: 'Gutter & Downpipe Cleaning',
    shortTitle: 'Gutter Cleaning',
    category: 'roof-solar',
    categoryLabel: 'Roof & Solar',
    shortDescription:
      'Thorough removal of leaves, sand, and debris from roof gutters and downpipes to help prevent overflow and water ingress.',
    heroDescription:
      'Protect your eaves, fascia, and ceilings before Perth winter storms by keeping gutters and downpipes clear and flowing.',
    detailedDescription: [
      'Gum leaves, pine needles, roof grit, and windblown sand quickly compact inside roof valleys and gutters across Perth. When heavy winter rain hits, blocked channels force water back under eaves or into wall cavities.',
      'Our gutter and downpipe cleaning service clears built-up debris cleanly by hand and flushes downpipe outlets to verify unobstructed drainage.',
    ],
    benefits: [
      'Helps prevent rainwater overflow, fascia rot, and internal ceiling stains',
      'Reduces dry leaf build-up around eaves during warmer WA months',
      'Checks downpipe outlets for blockages rather than leaving debris behind',
      'Clean ground-level tidy-up with removed debris bagged or composted',
    ],
    includedScope: [
      'Clearing leaves, silt, and roof debris from accessible gutters',
      'Checking and flushing downpipe tops and bends',
      'Clearing roof valleys where accessible',
      'Ground clean-up of any displaced leaf litter',
    ],
    idealFor: [
      'Homes surrounded by eucalyptus, peppermint, or palm trees',
      'Annual pre-winter property maintenance',
      'Strata complexes and commercial warehouses',
    ],
    image: '/images/service-gutter-cleaning.jpg',
    imageAlt: 'Technician safely clearing dry eucalyptus leaves from a modern Australian roofline gutter',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'When is the best time of year to clean gutters in Perth?',
        answer:
          'Late autumn before winter rains arrive — and again in late spring after heavy tree shedding — are the ideal times for Perth properties.',
      },
      {
        question: 'What happens to the leaves removed from our gutters?',
        answer:
          'We remove all debris cleanly from the roof line and place it neatly into your green waste bin or bag it for tidy disposal.',
      },
    ],
    seoTitle: 'Gutter & Downpipe Cleaning Perth | Bluebird Windows & Maintenance',
    seoDescription:
      'Reliable gutter and downpipe cleaning across Perth, WA. Prevent storm overflow and protect your roof line with Bluebird Windows & Maintenance.',
  },
  {
    id: 'solar-panel-cleaning',
    slug: 'solar-panel-cleaning',
    number: '04',
    title: 'Solar Panel Cleaning',
    shortTitle: 'Solar Panels',
    category: 'roof-solar',
    categoryLabel: 'Roof & Solar',
    shortDescription:
      'Chemical-free pure-water cleaning that gently lifts dust, bird droppings, and pollen to support optimal solar generation.',
    heroDescription:
      'Keep your rooftop solar array clear of baked-on dust, salt film, and bird droppings without harsh detergents or abrasive brushes.',
    detailedDescription: [
      'Perth enjoys abundant sunshine, yet long dry summers coat rooftop solar panels with fine red dust, pollen, coastal salt, and stubborn bird droppings that rain alone cannot wash away.',
      'We clean solar arrays using soft-bristle brushes and pure deionised water — zero soaps, zero abrasive pads, and careful attention around panel seals and mounting frames.',
    ],
    benefits: [
      'Supports consistent daylight absorption across every photovoltaic cell',
      'Pure deionised water leaves no mineral residue or detergent film',
      'Soft-bristle agitation protects anti-reflective glass coatings',
      'Visual check for heavy shading debris or noticeable surface damage',
    ],
    includedScope: [
      'Deionised pure-water rinse to loosen surface dust',
      'Gentle soft-brush agitation across each panel face',
      'Targeted removal of stubborn bird droppings and tree sap',
      'Final spot-free pure-water rinse',
    ],
    idealFor: [
      'Residential rooftop solar systems',
      'Commercial buildings with large solar arrays',
      'Properties near coastal breezes, busy roads, or tall trees',
    ],
    image: '/images/service-solar-panels.jpg',
    imageAlt: 'Technician gently cleaning rooftop solar panels with pure deionised water in Perth sunlight',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Why not just hose solar panels down with tap water?',
        answer:
          'Perth mains water contains dissolved minerals that leave cloudy white spots when they dry in warm sun. Pure deionised water dries completely clear without mineral film.',
      },
      {
        question: 'Can solar panel cleaning be bundled with window or gutter cleaning?',
        answer:
          'Yes. Many customers combine solar panel cleaning with exterior windows or gutters in one quote request for streamlined scheduling.',
      },
    ],
    seoTitle: 'Solar Panel Cleaning Perth | Pure Water Care | Bluebird Windows & Maintenance',
    seoDescription:
      'Safe, chemical-free pure-water solar panel cleaning for Perth homes and commercial roofs. Request a quote from Bluebird Windows & Maintenance.',
  },
  {
    id: 'flyscreen-track-cleaning',
    slug: 'flyscreen-track-cleaning',
    number: '05',
    title: 'Flyscreen & Window Track Cleaning',
    shortTitle: 'Flyscreens & Tracks',
    category: 'glass',
    categoryLabel: 'Glass & Windows',
    shortDescription:
      'Detailed vacuuming, washing, and wiping of sliding window tracks, door channels, and removable flyscreen or security mesh.',
    heroDescription:
      'Clean glass only looks its best when the surrounding tracks, sills, and flyscreens are equally free of grit and cobwebs.',
    detailedDescription: [
      'Even after spotless glass cleaning, dusty flyscreens and gritty sliding tracks allow windblown dirt to blow straight back onto freshly cleaned panes — and wear down sliding door rollers prematurely.',
      'We carefully remove accessible flyscreens for gentle washing, vacuum out compacted sand and insects from window channels, and detail-wipe tracks until smooth.',
    ],
    benefits: [
      'Prevents dusty mesh from transferring grime back onto clean glass',
      'Helps sliding doors and windows glide smoothly without sandy grit',
      'Removes cobwebs, dead insects, and built-up coastal sand from channels',
      'Improves airflow and freshness through open screen doors',
    ],
    includedScope: [
      'Careful removal and soft wash of accessible flyscreens',
      'Dry vacuuming of sandy debris inside window and sliding door tracks',
      'Damp detailing of track grooves, corners, and weep holes',
      'Safe re-fitting and alignment check of removed screens',
    ],
    idealFor: [
      'Homes with sliding aluminium or architectural joinery',
      'Families wanting cleaner indoor airflow through open screens',
      'End-of-lease and spring property refreshes',
    ],
    image: '/images/service-flyscreen-tracks.jpg',
    imageAlt: 'Spotless dark aluminium sliding door track channel and clean flyscreen mesh on a Perth residence',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Do you clean fixed security screens as well as removable flyscreens?',
        answer:
          'Yes. Removable mesh screens are taken down and washed on both sides, while fixed security screens are brushed and rinsed cleanly in place.',
      },
      {
        question: 'Should I add flyscreens and tracks to my window cleaning quote?',
        answer:
          'Yes — selecting both together lets us clean the screens and tracks before final glass detailing so no dust transfers back onto fresh panes.',
      },
    ],
    seoTitle: 'Flyscreen & Window Track Cleaning Perth | Bluebird Windows & Maintenance',
    seoDescription:
      'Detailed flyscreen washing and window track vacuuming across Perth. Keep glass and joinery spotless with Bluebird Windows & Maintenance.',
  },
  {
    id: 'glass-balustrade-cleaning',
    slug: 'glass-balustrade-cleaning',
    number: '06',
    title: 'Glass Balustrade Cleaning',
    shortTitle: 'Glass Balustrades',
    category: 'glass',
    categoryLabel: 'Glass & Windows',
    shortDescription:
      'Precision interior and exterior cleaning for frameless balcony balustrades, pool fencing, and stairwell glass panels.',
    heroDescription:
      'Restore crystal clarity to pool fencing, upper balcony balustrades, and architectural glass without leaving marks on timber decking or stonework.',
    detailedDescription: [
      'Pool glass fencing and balcony balustrades catch chlorine splashes, sunscreen fingerprints, coastal salt, and rain spots faster than almost any other surface around a home.',
      'We clean both faces of every balustrade panel, detail around stainless steel spigots and handrails, and use controlled water application to keep adjacent decks and paved surrounds tidy.',
    ],
    benefits: [
      'Restores uninterrupted views across pools, gardens, and coastal balconies',
      'Removes sunscreen smudges, chlorine spots, and coastal salt film',
      'Careful detailing around spigots, clamps, and top capping rails',
      'Safe handling around raised balcony edges and wet pool surrounds',
    ],
    includedScope: [
      'Both sides of frameless and semi-frameless balustrade glass cleaned',
      'Stainless steel handrails and spigot bases wiped down',
      'Pool glass fencing perimeter detailing',
      'Internal glass staircase balustrades',
    ],
    idealFor: [
      'Frameless glass pool fencing',
      'Two-storey coastal balconies and alfresco decks',
      'Commercial atrium and stairwell balustrades',
    ],
    image: '/images/service-glass-balustrade.jpg',
    imageAlt: 'Crystal-clear frameless glass pool fencing and balcony balustrade overlooking coastal Perth waters',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Can you reach the outer face of second-storey balcony glass?',
        answer:
          'Yes. Where safe reach allows, we clean exterior balustrade faces using angled pure-water poles or controlled access tools without risking damage to surrounding facades.',
      },
      {
        question: 'Can heavy pool water spotting be removed from glass fencing?',
        answer:
          'Light mineral marks lift with routine cleaning. If bore water or pool splash has etched into the glass over years, our Hard Water Stain Removal service can be added.',
      },
    ],
    seoTitle: 'Glass Balustrade & Pool Fence Cleaning Perth | Bluebird Windows & Maintenance',
    seoDescription:
      'Crystal-clear glass balustrade and pool fence cleaning in Perth, WA. Safe detailing around decking and spigots.',
  },
  {
    id: 'hard-water-stain-removal',
    slug: 'hard-water-stain-removal',
    number: '07',
    title: 'Hard Water Stain Removal',
    shortTitle: 'Hard Water Removal',
    category: 'glass',
    categoryLabel: 'Glass & Windows',
    shortDescription:
      'Specialist restoration treatment to lift stubborn bore-water reticulation marks, calcium deposits, and mineral haze from exterior glass.',
    heroDescription:
      'Targeted mineral-scale treatment for Perth bore-water and sprinkler overspray stains that ordinary window cleaning cannot shift.',
    detailedDescription: [
      'Across Perth suburbs, garden bore-water sprinklers and reticulation overspray leave behind iron, calcium, and silica deposits that bake onto glass in the WA sun. Over time, standard detergents leave these white or chalky rings completely untouched.',
      'We inspect the severity of mineral build-up first, then apply glass-safe polishing compounds and specialist mineral treatments to restore clarity without scratching architectural glazing.',
    ],
    benefits: [
      'Lifts cloudy bore-water and reticulation spray marks from exterior panes',
      'Restores clarity to pool fencing, shower screens, and ground-floor windows',
      'Saves costly glass replacement when mineral deposits are caught early',
      'Test-patch assessment ensures suitability for tinted or coated glass',
    ],
    includedScope: [
      'Inspection of mineral depth and glass coating type',
      'Targeted mineral-scale treatment and non-scratch glass polishing',
      'Thorough rinse and final optical squeegee finish',
      'Practical advice on preventing future reticulation overspray',
    ],
    idealFor: [
      'Ground-floor windows hit by bore-water lawn sprinklers',
      'Glass pool fencing exposed to hard water and pool splash',
      'Bathrooms and outdoor showers with stubborn calcium haze',
    ],
    image: '/images/service-hard-water-removal.jpg',
    imageAlt: 'Window restoration technician polishing hard water mineral haze off architectural glass panels',
    isStockOrDemoVisual: false,
    faqs: [
      {
        question: 'Can every hard water stain be 100% removed?',
        answer:
          'Most surface calcium and bore-water deposits polish out cleanly. Very old stains that have permanently pitted or chemically etched the glass can be significantly improved, and we will always inspect and advise honestly before proceeding.',
      },
      {
        question: 'Should I upload close-up photos when requesting a quote for hard water stains?',
        answer:
          'Yes — clear daylight photos showing the haze or sprinkler marks at an angle help us assess affected panes and prepare an accurate quotation.',
      },
    ],
    seoTitle: 'Hard Water & Bore Stain Removal Perth | Bluebird Windows & Maintenance',
    seoDescription:
      'Specialist bore-water and calcium stain removal from windows and pool glass in Perth, WA. Upload photos for a tailored quote.',
  },
];

export const getServiceBySlug = (slug: string | undefined): ServiceItem | undefined =>
  SERVICES.find((service) => service.slug === slug);
