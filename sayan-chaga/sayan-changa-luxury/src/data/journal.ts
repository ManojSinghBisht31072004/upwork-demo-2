import { MEDIA } from './media';

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subheadings?: Array<{
    title: string;
    body: string;
  }>;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Botany' | 'Origin & Harvest' | 'Preparation' | 'Research';
  readingTime: string;
  publishedPlaceholder: string;
  authorPlaceholder: string;
  excerpt: string;
  heroImage: string;
  keyTakeaways: string[];
  sections: JournalSection[];
  faqs: Array<{ question: string; answer: string }>;
  relatedProductSlugs: string[];
  sources: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'what-is-siberian-chaga',
    title: 'What Is Siberian Chaga?',
    category: 'Botany',
    readingTime: '6 min read',
    publishedPlaceholder: 'Sample Editorial Date · March 2026',
    authorPlaceholder: 'Sayan Botanical Editorial Desk',
    excerpt:
      'Beyond the charcoal-black exterior of Inonotus obliquus: understanding the symbiotic biology between silver birch trees and Siberia’s long winters.',
    heroImage: MEDIA.macroBark,
    keyTakeaways: [
      'Chaga (Inonotus obliquus) is a sterile fungal sclerotium, not a soft-stemmed culinary mushroom.',
      'It develops predominantly on living Betula (birch) trees across subarctic forests over 5 to 15+ years.',
      'Traditional Eurasian preparations prized slow hot-water decoctions long before modern laboratory interest.',
      'Scientific studies remain largely preclinical; chaga is enjoyed as a botanical food/infusion rather than a medicine.',
    ],
    sections: [
      {
        id: 'anatomy-of-sclerotium',
        heading: 'A Forest Sclerotium, Not an Ordinary Mushroom',
        paragraphs: [
          'At first glance, wild chaga looks less like a mushroom and more like a charred burl of birch bark. Botanically known as Inonotus obliquus, this dense woody mass is a sterile conk—a tightly woven network of mycelium and compressed birch wood fibre—that emerges through bark fissures in cold northern forests.',
          'Beneath the protective charcoal-black outer crust rich in natural melanin lies a striking golden-cinnamon interior. It is this amber-hued core that traditional Siberian communities have shaved, dried, and simmered into deep mahogany tea for generations.',
        ],
      },
      {
        id: 'birch-symbiosis',
        heading: 'Why the Birch Host Matters',
        paragraphs: [
          'Although Inonotus obliquus can occasionally appear on alder or beech, authentic Siberian chaga grows almost exclusively on mature silver birch (Betula pendula) and white birch (Betula pubescens).',
          'As the organism grows slowly beneath harsh continental freeze-thaw cycles, it draws and concentrates compounds native to birch bark—most notably triterpenes such as betulin and betulinic acid—alongside fungal beta-glucans and polyphenols.',
        ],
        subheadings: [
          {
            title: 'Cold Climate Density',
            body: 'Short summers and sub-zero Siberian winters slow fungal growth, producing compact sclerotia rather than soft, fast-growing fruiting bodies.',
          },
          {
            title: 'Cultivated vs. Wild Harvested',
            body: 'Grain-grown mycelium cultivated indoors lacks the birch host and extreme seasonal stress that shape wild forest sclerotia.',
          },
        ],
      },
      {
        id: 'tradition-and-science',
        heading: 'Separating Historical Tradition from Scientific Evidence',
        paragraphs: [
          'Ethnobotanical records from Siberia, northern Eurasia, and Finland document chaga decoctions as an everyday warming beverage during long winters and periods of limited fresh vegetation.',
          'Modern analytical chemistry has identified melanin complexes, polysaccharides, and triterpenoids within wild sclerotia, and preliminary in vitro and animal studies explore antioxidant and cellular mechanisms. However, large-scale human clinical trials remain limited, and Sayan Chaga never claims that chaga prevents, treats, or cures any medical condition.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is chaga harvested from dead or living birch trees?',
        answer:
          'Traditional guidelines specify harvesting only from living birch trees, as chaga on dead or fallen trunks deteriorates quickly and loses vitality.',
      },
      {
        question: 'What does pure Siberian chaga taste like?',
        answer:
          'Prepared as a tea or extract, chaga has an earthy, smooth, gently woody taste with mild notes reminiscent of roasted bark and vanilla—without bitterness or caffeine.',
      },
    ],
    relatedProductSlugs: ['siberian-chaga-extract-powder', 'raw-wild-siberian-chaga-chunks'],
    sources: [
      'Saar, M. (1991). Fungi in Khanty folk medicine. Journal of Ethnopharmacology.',
      'Balandaykin, M. E., & Zmitrovich, I. V. (2015). Review on Chaga Medicinal Mushroom, Inonotus obliquus. International Journal of Medicinal Mushrooms.',
      'Duru, K. C. et al. (2019). The pharmacological potential and possible molecular mechanisms of action of Inonotus obliquus from preclinical studies. Phytotherapy Research.',
    ],
  },
  {
    slug: 'from-birch-forest-to-chaga-wild-harvesting',
    title: 'From Birch Forest to Chaga: Understanding Wild Harvesting',
    category: 'Origin & Harvest',
    readingTime: '5 min read',
    publishedPlaceholder: 'Sample Editorial Date · February 2026',
    authorPlaceholder: 'Sayan Field Research Notes',
    excerpt:
      'Inside the seasonal rhythms, forest stewardship, and low-temperature drying practices behind wild-harvested Sayan chaga.',
    heroImage: MEDIA.colorfulForestHarvest,
    keyTakeaways: [
      'Autumn and winter harvests take place when birch sap flow subsides and forest undergrowth clears.',
      'Responsible harvesters leave at least 20–30% of the conk intact on the trunk so the tree and mycelium recover.',
      'Immediate brushing and gentle drying prevent moisture spoilage without chemical preservatives.',
    ],
    sections: [
      {
        id: 'sayan-climate',
        heading: 'The Sayan Taiga Environment',
        paragraphs: [
          'Stretching across southern Siberia, the Sayan Mountains cradle vast stretches of mixed taiga where spruce, cedar, and silver birch endure dramatic seasonal extremes. Isolated far from industrial corridors, these remote birch stands provide clean air, mineral-rich snowmelt, and deep winter dormancy.',
        ],
      },
      {
        id: 'selective-harvesting',
        heading: 'Selective Winter & Late-Autumn Harvest',
        paragraphs: [
          'Experienced Siberian gatherers enter the forest primarily between late autumn and early spring. Once leaves fall and sap retreats into the roots, chaga conks become clearly visible against pale birch bark and hold lower free moisture.',
          'Crucially, thoughtful harvesting never strips a tree bare. Gatherers remove only mature outer sections with hand tools while leaving a portion anchored in the bark, allowing natural regeneration over subsequent years.',
        ],
      },
      {
        id: 'post-harvest-craft',
        heading: 'Trimming, Drying, and Freeze-Drying',
        paragraphs: [
          'Freshly collected chunks are cleaned of loose lichen and pale birch bark, divided into uniform pieces, and air-dried slowly. For concentrated extract powders, water extraction is followed by controlled freeze-drying rather than high-heat spray drying on starch carriers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does harvesting chaga kill the birch tree?',
        answer:
          'When gathered carefully by leaving the root portion inside the trunk and avoiding deep cuts into healthy cambium, a mature birch tree continues standing for years.',
      },
    ],
    relatedProductSlugs: ['raw-wild-siberian-chaga-chunks', 'wild-siberian-chaga-tea'],
    sources: [
      'Miina, J. et al. (2021). Inoculation success and management of Inonotus obliquus in birch stands. Forest Ecology and Management.',
      'Sayan Chaga Traditional Sourcing Archive — Siberian Birch Harvesting Standards.',
    ],
  },
  {
    slug: 'how-to-prepare-chaga-tea',
    title: 'How to Prepare Chaga Tea: Infusion, Decoction & Extract',
    category: 'Preparation',
    readingTime: '4 min read',
    publishedPlaceholder: 'Sample Editorial Date · January 2026',
    authorPlaceholder: 'Sayan Culinary & Ritual Desk',
    excerpt:
      'From a two-minute stir of freeze-dried extract to an unhurried ninety-minute chunk decoction—choosing the right brew for your morning.',
    heroImage: MEDIA.ritualTea,
    keyTakeaways: [
      'Extract powder dissolves instantly in hot water (75–90°C) with zero straining.',
      'Loose ground chaga tea works well in a French press or teapot for 10–15 minutes.',
      'Whole raw chunks reward slow simmering below a rolling boil and can be reused up to three times.',
    ],
    sections: [
      {
        id: 'method-extract',
        heading: 'Method 1: Instant Botanical Extract Ritual',
        paragraphs: [
          'For weekday mornings, measure 1/4 to 1/2 teaspoon of freeze-dried Sayan Chaga Extract Powder into a warm stoneware mug. Pour freshly heated water (around 80°C rather than a violent boil) and stir until silky dark amber.',
          'Many enthusiasts blend the dissolved extract with oat milk, a drop of raw cedar honey, or morning espresso for earthy depth without acidity.',
        ],
      },
      {
        id: 'method-loose-tea',
        heading: 'Method 2: Loose Chaga Tea Steep',
        paragraphs: [
          'Add 1 to 2 teaspoons of fine-cut Wild Siberian Chaga Tea per cup into a French press or fine-mesh infuser. Steep covered for 10–15 minutes to coax out aromatic wood notes and a clear reddish-brown liquor.',
        ],
      },
      {
        id: 'method-decoction',
        heading: 'Method 3: Traditional Whole-Chunk Decoction',
        paragraphs: [
          'Place 2–3 dried chunks into a ceramic or stainless pot with one litre of cold spring water. Warm slowly until gentle steam rises and tiny bubbles form around the edges, then cover and maintain a low simmer for 45 to 90 minutes.',
          'Strain into a glass carafe. Refrigerate leftover infusion for up to three days and enjoy warm or over ice.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I boil chaga violently?',
        answer:
          'Gentle simmering below a vigorous rolling boil is preferred traditionally, preserving aroma and preventing rapid water evaporation.',
      },
    ],
    relatedProductSlugs: ['wild-siberian-chaga-tea', 'siberian-chaga-extract-powder', 'raw-wild-siberian-chaga-chunks'],
    sources: [
      'Traditional Siberian & Karelian Decoction Methods — Boreal Ethnobotany Compendium.',
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
