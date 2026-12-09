import { BrandProfile, MediaAsset, PageContentEntry } from '@/types/cms';

export const BRAND_PROFILES: Record<'mall' | 'market', BrandProfile> = {
  mall: {
    id: 'mall',
    name: { en: 'Ruamchok Mall', th: 'รวมโชคมอลล์' },
    tagline: {
      en: 'Premium Shopping, Dining & Contemporary Lifestyle',
      th: 'ศูนย์การค้าไลฟ์สไตล์ ช้อปปิ้ง และร้านอาหารระดับพรีเมียม',
    },
    summary: {
      en: 'An air-conditioned architectural retail destination in Chiang Mai featuring curated fashion boutiques, specialty coffee roasters, wellness studios, and family dining terraces.',
      th: 'ศูนย์การค้าสถาปัตยกรรมร่วมสมัยใจกลางย่านรวมโชค รวบรวมแฟชั่น คาเฟ่สเปเชียลตี้ สตูดิโอสุขภาพ และร้านอาหารบรรยากาศดีสำหรับทุกคนในครอบครัว',
    },
    accentHex: '#0F213E',
    secondaryHex: '#D4A037',
    logoPath: '/img/logo-mall.svg',
    heroImage: '/img/mall-atrium-interior.jpg',
    hours: { en: 'Daily · 10:00 AM – 9:30 PM', th: 'เปิดทุกวัน · 10:00 – 21:30 น.' },
    highlights: [
      { en: '3 Curated Floors · Atrium & Dining Terrace', th: '3 ชั้นครบครัน · โซนเอเทรียมและเทอร์เรซอาหาร' },
      { en: 'Covered Parking & EV Charging Bays (Demo)', th: 'ที่จอดรถในร่มและจุดชาร์จรถไฟฟ้า (ตัวอย่าง)' },
      { en: 'Concierge & Family Lounge', th: 'เคาน์เตอร์ประชาสัมพันธ์และพื้นที่ครอบครัว' },
    ],
  },
  market: {
    id: 'market',
    name: { en: 'Ruamchok Market', th: 'ตลาดรวมโชค' },
    tagline: {
      en: 'Local Culture, Culinary Heritage & Community Craft',
      th: 'เสน่ห์วิถีท้องถิ่น อาหารเหนือ และตลาดชุมชนมีชีวิต',
    },
    summary: {
      en: 'Chiang Mai’s beloved open-air market experience uniting morning farm-fresh produce, artisan craft makers, and glowing lantern-lit evening street food.',
      th: 'ตลาดชุมชนและแหล่งรวมวัฒนธรรมอาหารของเชียงใหม่ ผสานตลาดสดยามเช้า ตรอกงานคราฟต์ท้องถิ่น และลานสตรีทฟู้ดยามเย็นอันคึกคัก',
    },
    accentHex: '#B45309',
    secondaryHex: '#0F766E',
    logoPath: '/img/logo-market.svg',
    heroImage: '/img/market-evening-food.jpg',
    hours: { en: 'Daily · 6:00 AM – 10:00 PM', th: 'เปิดทุกวัน · 06:00 – 22:00 น.' },
    highlights: [
      { en: 'Morning Farmers Hall & Evening Night Zone', th: 'โซนตลาดสดยามเช้า และลานอาหารยามเย็น' },
      { en: '40+ Local Food & Heritage Craft Makers', th: 'ร้านอาหารท้องถิ่นและงานคราฟต์กว่า 40 ร้าน' },
      { en: 'Direct Pedestrian Bridge to Ruamchok Mall', th: 'ทางเดินเชื่อมต่อโดยตรงกับรวมโชคมอลล์' },
    ],
  },
};

export const INITIAL_PAGES: PageContentEntry[] = [
  {
    id: 'page-home',
    route: '/',
    title: { en: 'Home — Ruamchok Mall & Ruamchok Market', th: 'หน้าแรก — รวมโชคมอลล์ และ ตลาดรวมโชค' },
    metaDescription: {
      en: 'Chiang Mai’s premier shopping, dining, and lifestyle destination.',
      th: 'สองจุดหมายแห่งไลฟ์สไตล์ ประสบการณ์เหนือระดับในเชียงใหม่',
    },
    heroHeadline: {
      en: 'Ruamchok Mall & Market',
      th: 'รวมโชคมอลล์ และ ตลาดรวมโชค',
    },
    heroSubheadline: {
      en: 'Chiang Mai’s premier shopping and lifestyle destination.',
      th: 'สัมผัสการช้อปปิ้ง ร้านอาหาร วัฒนธรรมล้านนา และกิจกรรมชุมชนในเชียงใหม่',
    },
    updatedAt: '2026-12-08',
  },
  {
    id: 'page-mall',
    route: '/mall',
    title: { en: 'Ruamchok Mall', th: 'รวมโชคมอลล์' },
    metaDescription: { en: 'Premium retail, cafés, dining and wellness in Chiang Mai.', th: 'ศูนย์การค้าไลฟ์สไตล์ คาเฟ่ ร้านอาหาร และบริการครบวงจร' },
    heroHeadline: { en: 'Ruamchok Mall', th: 'รวมโชคมอลล์' },
    heroSubheadline: { en: 'Contemporary shopping, specialty dining, and effortless everyday comfort.', th: 'ประสบการณ์ช้อปปิ้งและไลฟ์สไตล์ร่วมสมัยในบรรยากาศผ่อนคลาย' },
    updatedAt: '2026-12-08',
  },
  {
    id: 'page-market',
    route: '/market',
    title: { en: 'Ruamchok Market', th: 'ตลาดรวมโชค' },
    metaDescription: { en: 'Local Northern Thai food, crafts, and community gatherings.', th: 'ตลาดอาหารท้องถิ่น งานคราฟต์ และวิถีชุมชนเชียงใหม่' },
    heroHeadline: { en: 'Ruamchok Market', th: 'ตลาดรวมโชค' },
    heroSubheadline: { en: 'Warm twilight lanterns, heritage Northern flavours, and Chiang Mai craft makers.', th: 'เสน่ห์อาหารพื้นเมืองล้านนา งานคราฟต์ และบรรยากาศยามเย็นที่อบอุ่น' },
    updatedAt: '2026-12-08',
  },
  {
    id: 'page-leasing',
    route: '/leasing',
    title: { en: 'Leasing Opportunities', th: 'โอกาสการเช่าพื้นที่ธุรกิจ' },
    metaDescription: { en: 'Commercial retail and food spaces at Ruamchok Chiang Mai.', th: 'พื้นที่เช่าร้านค้าและร้านอาหาร ณ รวมโชค เชียงใหม่' },
    heroHeadline: { en: 'Grow Your Business in Chiang Mai', th: 'เติบโตธุรกิจของคุณในเชียงใหม่' },
    heroSubheadline: { en: 'Flexible Mall & Market commercial spaces built for thriving Chiang Mai brands.', th: 'พื้นที่ธุรกิจยืดหยุ่นทั้งในมอลล์และตลาด พร้อมฐานลูกค้าประจำตลอดวัน' },
    updatedAt: '2026-12-08',
  },
];

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  { id: 'med-01', title: 'Homepage Golden Hour Exterior', path: '/img/hero-ruamchok-mall.jpg', category: 'Hero', dimensions: '16:9 Photo', notes: 'Primary homepage hero photograph' },
  { id: 'med-02', title: 'Mall Atrium Interior', path: '/img/mall-atrium-interior.jpg', category: 'Mall', dimensions: '16:9 Photo', notes: 'Ruamchok Mall atrium & lifestyle boutiques' },
  { id: 'med-03', title: 'Market Evening Culinary Walk', path: '/img/market-evening-food.jpg', category: 'Market', dimensions: '16:9 Photo', notes: 'Ruamchok Market hero & food stalls' },
  { id: 'med-04', title: 'Mall Fashion Shoppers Gallery', path: '/img/store-fashion-shoppers.jpg', category: 'Stores', dimensions: '16:9 Photo', notes: 'Store Directory banner & fashion cards' },
  { id: 'med-05', title: 'Artisan Specialty Coffee Bar', path: '/img/store-artisan-cafe.jpg', category: 'Stores', dimensions: '4:3 Photo', notes: 'Specialty cafés & bakery showcase' },
  { id: 'med-06', title: 'Thai & Japanese Culinary Feast', path: '/img/store-culinary-feast.jpg', category: 'Stores', dimensions: '4:3 Photo', notes: 'Dining & food festival photography' },
  { id: 'med-07', title: 'Tech & Minimalist Lifestyle Showroom', path: '/img/store-tech-lifestyle.jpg', category: 'Stores', dimensions: '4:3 Photo', notes: 'Electronics & home decor showcase' },
  { id: 'med-08', title: 'Lanna Cultural Festival Stage', path: '/img/events-lanna-festival.jpg', category: 'Events', dimensions: '16:9 Photo', notes: 'Cultural festivals & community events' },
  { id: 'med-09', title: 'Twilight Live Music Concert', path: '/img/events-live-concert.jpg', category: 'Events', dimensions: '16:9 Photo', notes: 'Events hero & live concert archive' },
  { id: 'med-10', title: 'Flagship Retail Space', path: '/img/leasing-commercial-space.jpg', category: 'Leasing', dimensions: '16:9 Photo', notes: 'Leasing showroom & commercial interiors' },
  { id: 'med-11', title: 'Chiang Mai Community Courtyard', path: '/img/about-chiang-mai-courtyard.jpg', category: 'Hero', dimensions: '16:9 Photo', notes: 'About & Chiang Mai lifestyle showcase' },
  { id: 'med-12', title: 'Golden Hour Doi Suthep Temple', path: '/img/contact-doi-suthep-temple.jpg', category: 'Hero', dimensions: '16:9 Photo', notes: 'Contact Us hero & Stay Updated card' },
  { id: 'med-13', title: 'Chiang Mai Destination Map', path: '/img/contact-location-map.svg', category: 'Map', dimensions: '960x540 SVG', notes: 'Ruamchok Chiang Mai stylized map' },
];
