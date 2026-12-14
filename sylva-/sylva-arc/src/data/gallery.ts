import { CLUB_CONFIG } from '@/config';
import { GalleryItem } from '@/types/archery';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero-dawn-archer',
    image: CLUB_CONFIG.images.hero,
    category: 'archery',
    aspect: 'landscape',
    title: {
      uk: 'Ранковий натяг серед дубів',
      en: 'Morning Draw Beneath the Oaks',
    },
    caption: {
      uk: 'Стрільба з дерев’яного лонгбоу на світанку, коли лісовий туман тримає тишу.',
      en: 'Drawing a handcrafted wooden longbow at dawn while forest mist holds the glade in stillness.',
    },
    alt: {
      uk: 'Традиційний лучник у зеленому вбранні натягує дерев’яний лук серед ранкового лісу',
      en: 'Traditional archer in forest green wool drawing a wooden longbow in a misty woodland',
    },
  },
  {
    id: 'yew-bow-quiver',
    image: CLUB_CONFIG.images.longbowCraft,
    category: 'craft',
    aspect: 'portrait',
    title: {
      uk: 'Тис, льон і натуральне перо',
      en: 'Yew Wood, Linen & Natural Feather',
    },
    caption: {
      uk: 'Традиційний лук із цільного дерева, вощена лляна тятива та шкіряний сагайдак.',
      en: 'A single-piece wooden longbow paired with twisted linen string and hand-stitched leather quiver.',
    },
    alt: {
      uk: 'Дерев’яний лук і шкіряний сагайдак зі стрілами на моховому камені в лісі',
      en: 'Handcrafted wooden longbow and leather quiver with feathered arrows resting on mossy stone',
    },
  },
  {
    id: 'straw-target-fern',
    image: CLUB_CONFIG.images.forestTarget,
    category: 'archery',
    aspect: 'landscape',
    title: {
      uk: 'Солом’яна мішень серед папороті',
      en: 'Woven Straw Target Among Ferns',
    },
    caption: {
      uk: 'Кучність трьох дерев’яних стріл на польовому рубежі під м’яким вечірнім світлом.',
      en: 'Three feather-fletched wooden arrows grouped cleanly along a quiet woodland field target.',
    },
    alt: {
      uk: 'Плетена солом’яна мішень для стрільби з лука серед лісової папороті з трьома стрілами',
      en: 'Traditional woven straw archery target surrounded by ferns with three wooden arrows',
    },
  },
  {
    id: 'fletching-bench',
    image: CLUB_CONFIG.images.fletchingCraft,
    category: 'craft',
    aspect: 'portrait',
    title: {
      uk: 'Майстерня оперення стріл',
      en: 'The Arrow Fletching Bench',
    },
    caption: {
      uk: 'Ручна робота з дерев’яними древками, бджолиним воском, латунними наконечниками та пір’ям.',
      en: 'Hand-fitting wooden shafts with natural feathers, beeswax, linen thread, and brass field points.',
    },
    alt: {
      uk: 'Майстер оперення дерев’яних стріл працює за дубовим столом під лісовим навісом',
      en: 'Craftsman fletching wooden arrows at a weathered oak bench inside a forest shelter',
    },
  },
  {
    id: 'woodland-community-line',
    image: CLUB_CONFIG.images.archerySession,
    category: 'community',
    aspect: 'landscape',
    title: {
      uk: 'Спільна лінія вогню на галявині',
      en: 'Shared Shooting Line in the Glade',
    },
    caption: {
      uk: 'Суботня практика пліч-о-пліч: спокійний темп, взаємна повага та живий обмін досвідом.',
      en: 'Side-by-side woodland practice grounded in steady pacing, shared respect, and fellowship.',
    },
    alt: {
      uk: 'Група лучників у традиційному одязі тренується разом на лісовій галявині',
      en: 'Group of traditional archers practicing together in a sunlit woodland clearing',
    },
  },
  {
    id: 'woodland-clearing-range',
    image: CLUB_CONFIG.images.about,
    category: 'community',
    aspect: 'landscape',
    title: {
      uk: 'Тихе коло під кронами дубів',
      en: 'Quiet Clearing Beneath Oak Canopies',
    },
    caption: {
      uk: 'Наш лісовий майданчик: природний рельєф, дерев’яні підставки й жодного зайвого шуму.',
      en: 'Our woodland range shaped by natural terrain, timber stands, and the quiet rhythm of the trees.',
    },
    alt: {
      uk: 'Лісова галявина зі солом’яними мішенями на дерев’яних стійках та лучником удалині',
      en: 'Woodland archery clearing with woven straw target butts and an archer along the path',
    },
  },
];
