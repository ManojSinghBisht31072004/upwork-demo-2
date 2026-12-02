import { TravelGuide } from '../types/travel';

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: 'guide-crete-south',
    slug: 'kretas-lugna-sydkust',
    title: 'Kretas lugna sydkust — bortom de största badorterna',
    kicker: 'Destinationsguide · Kreta',
    destinationSlug: 'kreta',
    readTime: '4 min läsning',
    excerpt:
      'Mellan Chania och Paleochora väntar små familjedrivna hotell, klippvikar med kristallklart vatten och långa middagar under olivträden.',
    body: [
      'Medan norra Kreta lockar med klassiska sandstränder och direktbussar från Chania flygplats, erbjuder öns västra och södra kuststräckor ett märkbart lugnare tempo. Redan en halvtimme söderut förändras landskapet till karga kalkstensberg och doftande timjanhedar.',
      'För svenska resenärer som söker boutiquehotell snarare än stora anläggningar är maj, juni och september idealiska månader. Vattnet håller behagliga 22–25 grader och kvällarna är milda nog för sena middagar på stenterrassen.',
      'Jämför paketresor från både Chania och Heraklion beroende på vilken del av ön du vill bo på — ofta skiljer transfertid och totalpris med över 1 500 kr per person mellan olika researrangörer.',
    ],
    image: '/images/hero-mediterranean-terrace.jpg',
    imageAlt: 'Solbelyst stenterrass med linnesängar och havsutsikt på Kreta',
  },
  {
    id: 'guide-mallorca-tramuntana',
    slug: 'tramuntana-och-sma-vikar',
    title: 'Serra de Tramuntana och vikarna kring Deià',
    kicker: 'Reseinspiration · Mallorca',
    destinationSlug: 'mallorca',
    readTime: '5 min läsning',
    excerpt:
      'Kombinera morgonvandringar längs gamla åsnestigar med svalkande dopp i Mallorcas skyddade stenbukter.',
    body: [
      'Mallorca är betydligt mer än klassisk solsemester. På västkusten reser sig bergskedjan Serra de Tramuntana brant upp från havet och ramar in sandstensbyar som Deià, Valldemossa och Sóller.',
      'Ett genomtänkt val av boende gör hela skillnaden: välj ett mindre hotell med frukost inkluderad i Palma eller Sóller så har du friheten att äta lunch i hamnar och på vingårdar längs kusten.',
      'Flygtiden från Stockholm Arlanda och Göteborg Landvetter ligger runt tre och en halv timme, vilket gör Mallorca till ett utmärkt val även för fem dagars förlängd weekend.',
    ],
    image: '/images/dest-mallorca-tramuntana.jpg',
    imageAlt: 'Utsikt över byn Deià och havet på Mallorca i kvällsljus',
  },
  {
    id: 'guide-madeira-levadas',
    slug: 'vandring-och-atlantbad-pa-madeira',
    title: 'Gröna levador och naturliga havspooler på Madeira',
    kicker: 'Natur & Återhämtning · Madeira',
    destinationSlug: 'madeira',
    readTime: '4 min läsning',
    excerpt:
      'Där lagerträdsklädda berg möter Atlantens dyningar finns några av Europas mest säregna kusthotell.',
    body: [
      'Madeira passar resenärer som vill kombinera behaglig värme med rörelse och stillhet. De historiska bevattningskanalerna — levadorna — löper som vandringsleder genom dimhöljda dalar och förbi vattenfall.',
      'Efter en förmiddag i bergen kring Rabaçal eller Santana väntar Porto Moniz naturliga lavapooler och avslappnade restauranger nere vid kusten i Funchal.',
      'Priserna på paketresor till Madeira varierar tydligt mellan vår och höst, så det lönar sig att jämföra avgångar från flera nordiska flygplatser.',
    ],
    image: '/images/dest-madeira-cliffs.jpg',
    imageAlt: 'Dramatiska gröna kustklippor och havspool på Madeira',
  },
];
