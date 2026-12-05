import { Article } from '@/types';

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'porcelain-vs-ceramic-tiles',
    title: 'Porcelain vs Ceramic Tiles: Understanding the Differences',
    category: 'Tile Education',
    featuredImage: '/assets/aistudio/image_0f6788d2.png',
    excerpt:
      'A clear technical guide comparing clay composition, kiln density, water absorption rates, and architectural suitability between porcelain and ceramic surfaces.',
    publishedAt: '2026-10-14',
    readTime: '6 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'How Clay Composition and Firing Define Performance',
        paragraphs: [
          'Although porcelain and ceramic belong to the same fired-clay family, their internal density differs significantly. Porcelain uses finely milled kaolin clay, feldspar, and quartz pressed at high tonnage and vitrified above 1,200°C. Ceramic tiles typically use red or white earthenware clay fired at slightly lower temperatures.',
          'Under ISO 10545-3 testing, true porcelain absorbs less than 0.5% of its weight in water. Standard interior ceramic wall tiles absorb between 3% and 10%, making them lighter on vertical substrates but unsuitable for exterior freeze-thaw exposure.',
        ],
      },
      {
        heading: 'Side-by-Side Specification Comparison',
        paragraphs: [
          'Architects and buyers should align material class with structural load, moisture level, and maintenance expectations rather than visual appearance alone.',
        ],
        comparisonRows: [
          {
            criterion: 'Water Absorption (ISO 10545-3)',
            primary: '< 0.5% (Dense Vitrified)',
            secondary: '3% – 10% (Porous Body)',
          },
          {
            criterion: 'Primary Architectural Use',
            primary: 'Floors, Walls, Outdoors, Wet Zones',
            secondary: 'Interior Walls & Backsplashes',
          },
          {
            criterion: 'Frost & Thermal Shock',
            primary: 'Freeze-Thaw Resistant',
            secondary: 'Indoor Climate Only',
          },
          {
            criterion: 'Cutting & Installation Ease',
            primary: 'Requires diamond wet saw / pro blades',
            secondary: 'Lightweight, rapid scoring & cutting',
          },
        ],
      },
      {
        heading: 'When to Specify Each Material',
        subheading: 'Balancing Structural Rigor with Vertical Efficiency',
        paragraphs: [
          'Specify full-body or glazed porcelain for high-traffic foyers, open-plan living areas, bathrooms, terraces, and commercial spaces. Reserve glazed white-body ceramic tiles for interior bathroom walls, feature niches, and kitchen backsplashes where lower slab weight eases vertical installation.',
        ],
      },
    ],
    relatedSlugs: ['what-are-vitrified-tiles', 'benefits-of-large-format-porcelain-slabs', 'best-tiles-for-bathrooms-and-wet-areas'],
    faqs: [
      {
        id: 'art1-faq1',
        topic: 'Tile Education',
        question: 'Can ceramic tiles be installed on exterior patios?',
        answer:
          'Standard porous ceramic tiles should not be installed outdoors in climates subject to rain or frost, as absorbed moisture expands when frozen and causes cracking. Specify <0.5% absorption porcelain instead.',
      },
      {
        id: 'art1-faq2',
        topic: 'Tile Education',
        question: 'Is porcelain always harder to clean than ceramic?',
        answer:
          'No. Both glazed ceramic and modern porcelain feature non-porous surface finishes that clean easily with warm water and pH-neutral detergents without sealing.',
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'how-to-choose-tiles-for-luxury-interiors',
    title: 'How to Choose Tiles for Luxury Interiors',
    category: 'Buying Guides',
    featuredImage: '/assets/aistudio/image_43b99048.png',
    excerpt:
      'Evaluating lighting direction, format scale, vein continuity, and tactile finish to compose cohesive residential and hospitality spaces.',
    publishedAt: '2026-10-02',
    readTime: '7 min read',
    author: 'Elena Visconti — Architectural Surfaces Lead (Demo Profile)',
    sections: [
      {
        heading: 'Start with Daylight Orientation and Scale',
        paragraphs: [
          'Surface finish interacts continuously with natural and artificial illumination. North-facing rooms with cool ambient light gain warmth from cream-grounded Calacatta or honed travertine planes. Sun-drenched south-facing villas benefit from matte or honed stone finishes that soften harsh specular glare.',
        ],
      },
      {
        heading: 'Minimizing Visual Interruptions with Rectified Edges',
        paragraphs: [
          'Luxury interiors rely on spatial continuity. Precision-rectified tiles have mechanically squared edges allowing 1.5 mm to 2 mm grout joints. Matching grout color closely to the dominant stone background tone allows floors to read as calm architectural monoliths rather than gridded grids.',
        ],
        bulletPoints: [
          'Select V2 variation for serene minimalist continuity across open floors.',
          'Select V3 book-matched veining for dramatic fireplace walls and double-height foyers.',
          'Always inspect physical samples under your project’s actual Kelvin lighting temperature.',
        ],
      },
    ],
    relatedSlugs: ['choosing-the-right-tile-size', 'understanding-matte-glossy-and-textured-finishes'],
    faqs: [
      {
        id: 'art2-faq1',
        topic: 'Buying Guides',
        question: 'How many extra tiles should be ordered for wastage?',
        answer:
          'Order 10% extra for standard rectangular layouts and 15% extra for diagonal installations, herringbone patterns, or large-format slabs requiring mitered corners.',
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'what-are-vitrified-tiles',
    title: 'What Are Vitrified Tiles?',
    category: 'Material Guides',
    featuredImage: '/assets/aistudio/image_69456e94.png',
    excerpt:
      'Exploring vitrification physics, full-body vs double-charge vs glazed vitrified tiles (GVT), and why vitrified surfaces excel in commercial architecture.',
    publishedAt: '2026-09-21',
    readTime: '5 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'The Science of Vitrification',
        paragraphs: [
          'Vitrification is the high-temperature fusion of silica, feldspar, and kaolin clay into a dense, glass-like crystalline structure. During firing, minerals melt into interstitial pores, sealing the tile body from moisture penetration and dramatically raising breaking strength.',
        ],
      },
      {
        heading: 'Key Vitrified Categories for Specifiers',
        paragraphs: [
          'Depending on project traffic and budget, manufacturers produce three primary vitrified structures: Full-Body Vitrified (uniform pigment throughout the thickness for extreme public footfall), Double-Charge (thick top wear layer), and Glazed Vitrified Porcelain (GVT/PGVT) offering high-definition stone, wood, or marble reproduction.',
        ],
      },
    ],
    relatedSlugs: ['porcelain-vs-ceramic-tiles', 'how-to-maintain-porcelain-surfaces'],
    faqs: [
      {
        id: 'art3-faq1',
        topic: 'Material Guides',
        question: 'Are vitrified tiles and porcelain tiles the same?',
        answer:
          'They share the same vitrified low-porosity classification (<0.5% water absorption). In international trade terminology, "vitrified tile" is often used in commercial and Asian/Middle Eastern specifications alongside "porcelain stoneware" in European standards.',
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'understanding-matte-glossy-and-textured-finishes',
    title: 'Understanding Matte, Glossy and Textured Finishes',
    category: 'Technical Knowledge',
    featuredImage: '/assets/aistudio/image_977ef0ad.png',
    excerpt:
      'How surface roughness affects slip ratings (DIN 51130 R-values), light reflectance, acoustic feel, and daily cleaning across interior zones.',
    publishedAt: '2026-09-08',
    readTime: '6 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'Matching Finish to Architectural Function',
        paragraphs: [
          'Choosing a tile finish is as critical as choosing its color. A mirror-polished slab amplifies ceiling height in dry formal foyers, whereas the exact same slab inside a wet walk-in shower could create slip risk.',
        ],
        comparisonRows: [
          {
            criterion: 'Matte / Natural (R10)',
            primary: 'Soft glare-free light diffusion; balanced traction',
            secondary: 'Living spaces, kitchens, bathrooms, retail',
          },
          {
            criterion: 'Polished / Glossy (R9)',
            primary: 'Mirror reflection; enhances color & vein depth',
            secondary: 'Feature walls, formal foyers, vanity surrounds',
          },
          {
            criterion: 'Lappato (Semi-Polished)',
            primary: 'Tactile micro-undulation with soft satin sheen',
            secondary: 'Upscale living salons, hospitality suites',
          },
          {
            criterion: 'Textured / Grip (R11)',
            primary: 'Structured micro-relief for wet barefoot & shoe grip',
            secondary: 'Pool decks, outdoor terraces, shower floors',
          },
        ],
      },
    ],
    relatedSlugs: ['best-tiles-for-bathrooms-and-wet-areas', 'how-to-choose-tiles-for-luxury-interiors'],
    faqs: [
      {
        id: 'art4-faq1',
        topic: 'Technical Knowledge',
        question: 'Do matte tiles show dirt more or less than glossy tiles?',
        answer:
          'Matte and honed surfaces conceal footprints, water spots, and fine dust much better than high-gloss polished tiles, making them easier to keep visually pristine in active kitchens and hallways.',
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'choosing-the-right-tile-size',
    title: 'Choosing the Right Tile Size for Your Space',
    category: 'Design Inspiration',
    featuredImage: '/assets/aistudio/image_908cfe01.png',
    excerpt:
      'Proportion guidelines for compact powder rooms, expansive open-plan residences, and commercial corridors using 60×120 cm to 160×320 cm modules.',
    publishedAt: '2026-08-25',
    readTime: '5 min read',
    author: 'Marco Bellini — Spatial Design Advisor (Demo Profile)',
    sections: [
      {
        heading: 'Debunking the Small-Room Small-Tile Myth',
        paragraphs: [
          'A frequent misconception is that compact rooms require small tiles. In reality, dense grids of small tiles create dozens of intersecting grout lines that visually fragment tight spaces. Installing 60×120 cm or 120×120 cm tiles with narrow 1.5 mm joints makes modest bathrooms and apartments appear noticeably wider.',
        ],
      },
      {
        heading: 'Proportion Benchmarks by Room Footprint',
        paragraphs: [
          'For corridors and linear kitchens, rectangular formats such as 60×120 cm laid parallel to the longest wall accentuate perspective. Open living areas above 45 m² showcase 120×120 cm or 120×278 cm slabs at full architectural scale.',
        ],
      },
    ],
    relatedSlugs: ['benefits-of-large-format-porcelain-slabs', 'how-to-choose-tiles-for-luxury-interiors'],
    faqs: [
      {
        id: 'art5-faq1',
        topic: 'Design Inspiration',
        question: 'What substrate flatness is required for 120×120 cm or larger tiles?',
        answer:
          'Large-format tiles require subfloors leveled within 2–3 mm over a 2-meter straightedge, paired with C2TE S1/S2 deformable adhesive and mechanical tile leveling clips.',
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'benefits-of-large-format-porcelain-slabs',
    title: 'Benefits of Large-Format Porcelain Slabs',
    category: 'Industry Insights',
    featuredImage: '/assets/aistudio/image_8bd79b63.png',
    excerpt:
      'Why architects specify 120×278 cm and 160×320 cm sintered porcelain slabs for walls, monolithic kitchens, staircases, and ventilated facades.',
    publishedAt: '2026-08-10',
    readTime: '6 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'Continuous Architectural Planes with Minimal Joints',
        paragraphs: [
          'Large-format porcelain slabs (up to 160×320 cm) span standard European ceiling heights in a single vertical piece. This eliminates horizontal grout seams, improves hygiene in hospitality bathrooms, and preserves dramatic marble or onyx veining intact.',
        ],
      },
      {
        heading: 'Thickness Engineering: 6 mm, 12 mm & 20 mm',
        paragraphs: [
          'Slim 6 mm slabs reduce dead weight on interior walls, elevators, and renovation tile-over-tile projects. Rigid 12 mm slabs enable mitered kitchen islands, waterfall counters, and sculpted dining tables, while 20 mm slabs handle structural exterior terraces.',
        ],
      },
    ],
    relatedSlugs: ['choosing-the-right-tile-size', 'porcelain-vs-ceramic-tiles'],
    faqs: [
      {
        id: 'art6-faq1',
        topic: 'Industry Insights',
        question: 'Can large-format porcelain slabs be used for kitchen countertops?',
        answer:
          'Yes. 12 mm and 20 mm porcelain slabs are non-porous, scratch-resistant, UV-stable, and withstand hot cookware without scorching or chemical sealing.',
      },
    ],
  },
  {
    id: 'art-7',
    slug: 'best-tiles-for-bathrooms-and-wet-areas',
    title: 'Best Tiles for Bathrooms and Wet Areas',
    category: 'Installation Guides',
    featuredImage: '/assets/aistudio/image_bae053e9.png',
    excerpt:
      'Specifying slip resistance, waterproofing membranes, epoxy grouts, and steam-safe wall cladding for residential spas and luxury wet rooms.',
    publishedAt: '2026-07-28',
    readTime: '6 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'Slip Performance & Barefoot Comfort',
        paragraphs: [
          'In wet rooms and walk-in showers, prioritize R10 or Class B/C barefoot slip ratings (DIN 51097). Honed or micro-textured porcelain maintains secure grip under soapy water without feeling abrasive underfoot.',
        ],
      },
      {
        heading: 'Waterproofing & Grout Selection',
        paragraphs: [
          'Tiles alone are never a waterproofing barrier—always install a continuous liquid-applied or sheet waterproofing membrane behind shower walls and floors. Finish joints with stain-proof two-component epoxy or polymer-modified hydrophobic grout.',
        ],
      },
    ],
    relatedSlugs: ['understanding-matte-glossy-and-textured-finishes', 'how-to-maintain-porcelain-surfaces'],
    faqs: [
      {
        id: 'art7-faq1',
        topic: 'Installation Guides',
        question: 'Are polished marble-effect tiles safe inside a shower?',
        answer:
          'Polished porcelain slabs are ideal for vertical shower walls where they shed water cleanly, but shower floors should always use a matte R10/R11 finish or smaller mosaic cuts for traction.',
      },
    ],
  },
  {
    id: 'art-8',
    slug: 'how-to-maintain-porcelain-surfaces',
    title: 'How to Maintain Porcelain Surfaces',
    category: 'Technical Knowledge',
    featuredImage: '/assets/aistudio/image_9e25065c.png',
    excerpt:
      'Post-installation grout haze removal, routine pH-neutral cleaning, and preserving lappato or honed porcelain clarity over decades.',
    publishedAt: '2026-07-12',
    readTime: '4 min read',
    author: 'Aurelia Technical Editorial Desk',
    sections: [
      {
        heading: 'The Critical First Wash After Installation',
        paragraphs: [
          'Most long-term cleaning complaints stem from incomplete post-grout residue removal rather than the tile itself. After cementitious grouting cures, perform a dedicated buffered acid-detergent wash (never pure muriatic acid) and rinse thoroughly so no chalky polymer film remains.',
        ],
      },
      {
        heading: 'Everyday Care Without Sealers or Waxes',
        paragraphs: [
          'Vitrified porcelain never requires impregnating stone sealers. Clean weekly using warm water and a non-filming, pH-neutral cleaner. Avoid oil soaps, wax polishes, and silicone enhancers that attract footprints over time.',
        ],
      },
    ],
    relatedSlugs: ['what-are-vitrified-tiles', 'best-tiles-for-bathrooms-and-wet-areas'],
    faqs: [
      {
        id: 'art8-faq1',
        topic: 'Technical Knowledge',
        question: 'Do marble-effect porcelain tiles ever need resealing?',
        answer:
          'No. Because porcelain is fired to near-zero porosity, liquids and oils cannot penetrate the surface—eliminating the annual sealing cycles required by natural quarried marble.',
      },
    ],
  },
];
