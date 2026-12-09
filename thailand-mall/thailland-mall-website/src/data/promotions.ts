import { PromotionItem } from '@/types/cms';

export const INITIAL_PROMOTIONS: PromotionItem[] = [
  {
    id: 'promo-01',
    slug: 'golden-hour-dining-privilege',
    title: {
      en: 'Golden Hour Dining Privilege — Up to 20% Off',
      th: 'สิทธิพิเศษมื้อเย็น Golden Hour ลดสูงสุด 20%',
    },
    brand: 'mall',
    category: { en: 'Dining', th: 'อาหารและเครื่องดื่ม' },
    storeName: { en: 'Participating Mall Restaurants', th: 'ร้านอาหารในรวมโชคมอลล์ที่ร่วมรายการ' },
    summary: {
      en: 'Dine across Ruamchok Mall’s 2nd Floor Terrace between 5:00 PM and 8:00 PM on weekdays to enjoy 15–20% savings plus complimentary artisanal tea.',
      th: 'อิ่มอร่อยที่โซนร้านอาหารชั้น 2 รวมโชคมอลล์ วันจันทร์–ศุกร์ เวลา 17:00 – 20:00 น. รับส่วนลด 15–20% พร้อมชาร้อนสูตรพิเศษฟรี',
    },
    terms: [
      {
        en: 'Valid Monday to Friday (excluding public holidays) at participating Mall restaurants.',
        th: 'ใช้สิทธิ์ได้วันจันทร์–ศุกร์ (ยกเว้นวันหยุดนักขัตฤกษ์) ณ ร้านอาหารที่ร่วมรายการในรวมโชคมอลล์',
      },
      {
        en: 'Demo promotional offer cannot be combined with other in-store voucher sets.',
        th: 'โปรโมชันตัวอย่างนี้ไม่สามารถใช้ร่วมกับคูปองส่วนลดอื่นๆ ได้',
      },
    ],
    startDate: '2026-11-01',
    expiryDate: '2027-01-31',
    image: '/img/store-culinary-feast.jpg',
    featured: true,
  },
  {
    id: 'promo-02',
    slug: 'weekend-market-tasting-pass',
    title: {
      en: 'Weekend Market Tasting Pass — 5 Dishes for 250 THB',
      th: 'พาสชิมอร่อยตลาดรวมโชคสุดสัปดาห์ 5 เมนู เพียง 250 บาท',
    },
    brand: 'market',
    category: { en: 'Culinary Market', th: 'ตลาดอาหาร' },
    storeName: { en: 'Ruamchok Market Night Zone', th: 'โซนตลาดยามเย็น ตลาดรวมโชค' },
    summary: {
      en: 'Sample five signature Northern Thai street dishes and craft herbal drinks across participating open-air market stalls every Friday through Sunday.',
      th: 'ลิ้มลองอาหารเหนือพื้นเมืองและเครื่องดื่มสมุนไพรจากร้านดัง 5 เมนูในตลาดรวมโชค ทุกวันศุกร์–อาทิตย์',
    },
    terms: [
      {
        en: 'Collect demo tasting stamps at the Market Information Desk starting 4:00 PM.',
        th: 'รับบัตรสะสมตราประทับตัวอย่างได้ที่จุดบริการตลาดรวมโชค ตั้งแต่เวลา 16:00 น.',
      },
      {
        en: 'Limited to 100 sample passes per weekend evening.',
        th: 'จำกัดสิทธิ์ตัวอย่าง 100 ชุดต่อวันศุกร์–อาทิตย์',
      },
    ],
    startDate: '2026-11-15',
    expiryDate: '2027-02-28',
    image: '/img/market-evening-food.jpg',
    featured: true,
  },
  {
    id: 'promo-03',
    slug: 'seasonal-linen-wardrobe-edit',
    title: {
      en: 'Cool Season Resort & Craft Collection Preview',
      th: 'พรีวิวคอลเลกชันรับลมหนาวและงานคราฟต์เชียงใหม่',
    },
    brand: 'mall',
    category: { en: 'Fashion & Lifestyle', th: 'แฟชั่นและไลฟ์สไตล์' },
    storeName: { en: 'Maison Lanna Atelier & Tactile Home', th: 'เมซอง ล้านนา และ แทคไทล์ โฮม' },
    summary: {
      en: 'Receive a complimentary handwoven linen pouch with purchases over 2,500 THB across Mall fashion and home decor boutiques.',
      th: 'รับฟรีกระเป๋าผ้าลินินทอมือเมื่อมียอดใช้จ่ายครบ 2,500 บาท ณ ร้านแฟชั่นและของแต่งบ้านในรวมโชคมอลล์',
    },
    terms: [
      {
        en: 'Present same-day Mall receipts at the Ground Floor Concierge.',
        th: 'แสดงใบเสร็จภายในวันเดียวกันที่เคาน์เตอร์ประชาสัมพันธ์ ชั้น G',
      },
      {
        en: 'While sample gift stock lasts.',
        th: 'ของสมนาคุณตัวอย่างมีจำนวนจำกัด',
      },
    ],
    startDate: '2026-12-01',
    expiryDate: '2027-01-15',
    image: '/img/store-fashion-shoppers.jpg',
    featured: true,
  },
  {
    id: 'promo-04',
    slug: 'morning-coffee-market-bundle',
    title: {
      en: 'Morning Farmers Market + Specialty Coffee Pairing',
      th: 'จับคู่ตลาดเช้าออร์แกนิกและกาแฟดอยโรสต์',
    },
    brand: 'all',
    category: { en: 'Lifestyle & Dining', th: 'ไลฟ์สไตล์และอาหาร' },
    storeName: { en: 'Doi Roast & Mae Kuang Harvest', th: 'ดอยโรสต์ และ แผงผักแม่กวง' },
    summary: {
      en: 'Enjoy 30 THB off any specialty pour-over at Ruamchok Mall when bringing your reusable market tote from Ruamchok Fresh Market before 11:00 AM.',
      th: 'รับส่วนลด 30 บาทสำหรับกาแฟดริปที่รวมโชคมอลล์ เมื่อนำถุงผ้าจากตลาดเช้ามาช้อปก่อนเวลา 11:00 น.',
    },
    terms: [
      {
        en: 'Valid daily between 8:00 AM and 11:00 AM as a cross-destination eco-reward.',
        th: 'ใช้สิทธิ์ได้ทุกวัน เวลา 08:00 – 11:00 น. เพื่อส่งเสริมการลดใช้ถุงพลาสติก',
      },
    ],
    startDate: '2026-10-01',
    expiryDate: '2027-03-31',
    image: '/img/store-artisan-cafe.jpg',
    featured: false,
  },
  {
    id: 'promo-05',
    slug: 'wellness-first-visit-trial',
    title: {
      en: 'Lifestyle Home & Botanical Recovery Bundle',
      th: 'แพ็กเกจตกแต่งบ้านและดูแลสุขภาพรับลมหนาว',
    },
    brand: 'mall',
    category: { en: 'Beauty & Wellness', th: 'ความงามและสุขภาพ' },
    storeName: { en: 'Sanctuary Living & Atelier Botanica', th: 'แซงชัวรี ลิฟวิ่ง และ อาเตอลิเยร์ โบทานิกา' },
    summary: {
      en: 'Receive a complimentary travel-size herbal mist with homeware or skincare sets over 1,800 THB.',
      th: 'รับฟรีสเปรย์สมุนไพรขนาดพกพาเมื่อช้อปชุดผลิตภัณฑ์ความงามหรือของแต่งบ้านครบ 1,800 บาท',
    },
    terms: [
      {
        en: 'Valid at participating Mall lifestyle & apothecary counters.',
        th: 'ใช้สิทธิ์ได้ที่เคาน์เตอร์ไลฟ์สไตล์และความงามในรวมโชคมอลล์',
      },
    ],
    startDate: '2026-11-10',
    expiryDate: '2027-02-15',
    image: '/img/store-tech-lifestyle.jpg',
    featured: false,
  },
  {
    id: 'promo-06',
    slug: 'craft-alley-artisan-weekend',
    title: {
      en: 'Handcrafted Souvenir Gift Wrapping at Craft Alley',
      th: 'บริการห่อของขวัญงานคราฟต์ด้วยผ้าขาวม้าและกระดาษสาฟรี',
    },
    brand: 'market',
    category: { en: 'Crafts & Gifts', th: 'งานคราฟต์และของขวัญ' },
    storeName: { en: 'Hang Dong Bamboo & Sankampaeng Co-op', th: 'โซนตรอกงานคราฟต์ ตลาดรวมโชค' },
    summary: {
      en: 'Every artisan ceramic, textile, or bamboo gift purchased at Craft Alley includes complimentary Chiang Mai Saa-paper gift wrapping.',
      th: 'ทุกการช้อปงานคราฟต์และสิ่งทอพื้นเมืองที่โซนตรอกงานคราฟต์ รับบริการห่อของขวัญด้วยกระดาษสาเชียงใหม่ฟรี',
    },
    terms: [
      {
        en: 'Available Saturdays and Sundays from 10:00 AM – 8:00 PM.',
        th: 'ให้บริการทุกวันเสาร์และอาทิตย์ เวลา 10:00 – 20:00 น.',
      },
    ],
    startDate: '2026-11-20',
    expiryDate: '2027-01-31',
    image: '/img/about-chiang-mai-courtyard.jpg',
    featured: false,
  },
];
