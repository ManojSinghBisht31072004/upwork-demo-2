export interface FAQItem {
  id: string;
  category: 'About Chaga' | 'Sourcing & Harvest' | 'Products & Usage' | 'Shipping & Orders';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-what-is-chaga',
    category: 'About Chaga',
    question: 'What is wild Siberian chaga and how does it differ from culinary mushrooms?',
    answer:
      'Chaga (Inonotus obliquus) is a dense, slow-growing fungal sclerotium that develops on living birch trees across northern climates. Unlike soft culinary mushrooms, chaga forms a hard charcoal-black outer crust protecting a golden-brown fibrous interior.',
  },
  {
    id: 'faq-caffeine',
    category: 'About Chaga',
    question: 'Does chaga contain caffeine or stimulants?',
    answer:
      'No. Pure Siberian chaga is naturally caffeine-free, making it suitable for morning rituals as well as quiet evening infusions.',
  },
  {
    id: 'faq-claims',
    category: 'About Chaga',
    question: 'Do Sayan Chaga products treat or prevent medical conditions?',
    answer:
      'No. Sayan Chaga products are botanical wellness foods and teas rooted in traditional Siberian use. They are not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified healthcare professional before adding any concentrated botanical extract to your routine if you are pregnant, nursing, taking medications, or managing a health condition.',
  },
  {
    id: 'faq-origin',
    category: 'Sourcing & Harvest',
    question: 'Where is Sayan Chaga harvested?',
    answer:
      'Our chaga is wild-harvested from mature silver birch forests in the Sayan region and surrounding Siberian taiga, far from urban and industrial activity.',
  },
  {
    id: 'faq-sustainable',
    category: 'Sourcing & Harvest',
    question: 'How do harvesters protect the birch forests?',
    answer:
      'Gathering takes place selectively from living birch trees during colder dormant seasons. Harvesters remove mature outer portions while leaving anchored mycelium intact so the host tree continues thriving.',
  },
  {
    id: 'faq-extract-vs-tea',
    category: 'Products & Usage',
    question: 'Should I choose Extract Powder, Loose Tea, or Raw Chunks?',
    answer:
      'Choose Freeze-Dried Extract Powder for instant dissolution in hot water or coffee without straining. Choose Wild Chaga Tea for a traditional 15-minute French press or teapot steep. Choose Raw Chunks if you enjoy slow 60-minute stovetop decoctions and reusing chunks across multiple brews.',
  },
  {
    id: 'faq-fillers',
    category: 'Products & Usage',
    question: 'Are maltodextrin, starch, or grain fillers used in your extracts?',
    answer:
      'No. Our extracts are produced from wild Siberian birch chaga sclerotium without maltodextrin, rice starch, mycelium-on-grain, or synthetic flow agents.',
  },
  {
    id: 'faq-storage',
    category: 'Products & Usage',
    question: 'How should I store chaga extract powder and raw chunks?',
    answer:
      'Keep jars and pouches tightly sealed in a cool, dry cupboard away from direct sunlight and steam. Avoid scooping extract powder with a wet spoon.',
  },
  {
    id: 'faq-shipping-demo',
    category: 'Shipping & Orders',
    question: 'How do checkout and shipping work in this redesign prototype?',
    answer:
      'This site is an interactive luxury brand redesign concept. Cart, quantity controls, and checkout preview run locally in your browser and are structured for direct connection to a future WooCommerce Storefront API.',
  },
  {
    id: 'faq-returns',
    category: 'Shipping & Orders',
    question: 'What is the standard policy for unopened botanical orders?',
    answer:
      'Under Sayan Chaga’s standard retail policy, unopened items in original sealed packaging may be requested for return or replacement support within 30 days of delivery by contacting customer care.',
  },
];
