import { LeasingSpace, LocalizedText } from '@/types/cms';

export const LEASING_BENEFITS: { title: LocalizedText; description: LocalizedText; metric: string }[] = [
  {
    title: { en: 'Strategic Ring Road Connectivity', th: 'ทำเลยุทธศาสตร์ติดถนนวงแหวนรอบกลาง' },
    description: {
      en: 'Positioned directly at Ruamchok Intersection linking residential communities in Fa Ham, Mae Rim, San Sai, and Chiang Mai Old City.',
      th: 'ตั้งอยู่บนสี่แยกรวมโชค เชื่อมต่อชุมชนที่อยู่อาศัยย่านฟ้าฮ่าม แม่ริม สันทราย และตัวเมืองเชียงใหม่ได้อย่างสะดวก',
    },
    metric: '15 min to Old City',
  },
  {
    title: { en: 'Dual-Destination Footfall Synergy', th: 'พลังดึงดูดลูกค้าจากสองจุดหมายเชื่อมถึงกัน' },
    description: {
      en: 'Morning fresh-market shoppers, daytime Mall office & family visitors, and lively evening dining crowds create all-day commercial momentum.',
      th: 'ผสานฐานลูกค้าตลาดเช้า กลุ่มครอบครัวและคนทำงานในมอลล์ช่วงกลางวัน และนักชิมยามเย็นอย่างต่อเนื่องตลอดวัน',
    },
    metric: '6 AM – 10 PM Flow',
  },
  {
    title: { en: 'Flexible Formats & Co-Marketing', th: 'ขนาดพื้นที่ยืดหยุ่นพร้อมการตลาดร่วม' },
    description: {
      en: 'From flagship double-height Mall showrooms to modular Market culinary kiosks and seasonal courtyard pop-ups supported by destination events.',
      th: 'มีตั้งแต่พื้นที่แฟลกชิปสโตร์ในมอลล์ ไปจนถึงคีออสอาหารและป๊อปอัพสโตร์ในตลาด พร้อมกิจกรรมส่งเสริมการตลาดตลอดปี',
    },
    metric: '12 – 280 sqm',
  },
];

export const INITIAL_LEASING_SPACES: LeasingSpace[] = [
  {
    id: 'lease-01',
    code: 'M-G09',
    title: { en: 'Atrium Corner Flagship', th: 'ห้องมุมแฟลกชิป โซนเอเทรียม ชั้น G' },
    brand: 'mall',
    zone: { en: 'Ruamchok Mall · Ground Floor', th: 'รวมโชคมอลล์ · ชั้น G' },
    sizeSqm: 145,
    idealFor: { en: 'Specialty Café, Flagship Retail, Showroom', th: 'คาเฟ่แบรนด์ดัง ร้านแฟลกชิป โชว์รูม' },
    availability: 'Available',
    rateLabel: { en: 'Demo Rate · Request Proposal', th: 'อัตราตัวอย่าง · ขอรับใบเสนอราคา' },
    features: [
      { en: 'Double-glazed corner frontage', th: 'หน้ากว้างกระจกใสสองด้าน' },
      { en: 'Direct fountain courtyard visibility', th: 'มองเห็นวิวสวนและลานน้ำพุ' },
      { en: 'Grease-trap & 3-phase power ready', th: 'รองรับระบบดักไขมันและไฟฟ้า 3 เฟส' },
    ],
    image: '/img/leasing-commercial-space.jpg',
  },
  {
    id: 'lease-02',
    code: 'M-210',
    title: { en: 'Dining Terrace Pavilion Unit', th: 'ยูนิตเทอร์เรซร้านอาหาร ชั้น 2' },
    brand: 'mall',
    zone: { en: 'Ruamchok Mall · 2nd Floor Terrace', th: 'รวมโชคมอลล์ · ชั้น 2 โซนอาหาร' },
    sizeSqm: 185,
    idealFor: { en: 'Full-Service Restaurant, Bistro, Dessert Bar', th: 'ร้านอาหารเต็มรูปแบบ บิสโทร ขนมหวาน' },
    availability: 'Available',
    rateLabel: { en: 'Demo Rate · Request Proposal', th: 'อัตราตัวอย่าง · ขอรับใบเสนอราคา' },
    features: [
      { en: 'Covered outdoor balcony seating allowance', th: 'มีพื้นที่ระเบียงรองรับโต๊ะกลางแจ้ง' },
      { en: 'Dedicated exhaust & kitchen prep zone', th: 'เดินท่อดูดควันและพื้นที่เตรียมครัวพร้อม' },
    ],
    image: '/img/mall-atrium-interior.jpg',
  },
  {
    id: 'lease-03',
    code: 'M-122',
    title: { en: 'Wellness & Service Suite', th: 'ยูนิตคลินิกความงามและบริการ ชั้น 1' },
    brand: 'mall',
    zone: { en: 'Ruamchok Mall · 1st Floor Gallery', th: 'รวมโชคมอลล์ · ชั้น 1' },
    sizeSqm: 88,
    idealFor: { en: 'Aesthetic Clinic, Dental, Optical, Travel Lounge', th: 'คลินิกความงาม ทันตกรรม แว่นตา บริการ' },
    availability: 'Available',
    rateLabel: { en: 'Demo Rate · Request Proposal', th: 'อัตราตัวอย่าง · ขอรับใบเสนอราคา' },
    features: [
      { en: 'Calm acoustic corridor location', th: 'ทำเลสงบเป็นส่วนตัวใกล้ลิฟต์โดยสาร' },
      { en: 'Plumbing points installed', th: 'ติดตั้งจุดเดินท่อประปาเรียบร้อย' },
    ],
    image: '/img/leasing-commercial-space.jpg',
  },
  {
    id: 'lease-04',
    code: 'K-N14',
    title: { en: 'Night Market Culinary Pavilion', th: 'คีออสอาหารโซนตลาดยามเย็น' },
    brand: 'market',
    zone: { en: 'Ruamchok Market · Twilight Courtyard', th: 'ตลาดรวมโชค · ลานอาหารค่ำ' },
    sizeSqm: 18,
    idealFor: { en: 'Street Food Concept, Craft Drinks, Bakery', th: 'สตรีทฟู้ด เครื่องดื่ม เบเกอรี' },
    availability: 'Available',
    rateLabel: { en: 'Flexible Monthly Demo Package', th: 'แพ็กเกจรายเดือนยืดหยุ่น (ตัวอย่าง)' },
    features: [
      { en: 'Adjacent to shared lantern seating', th: 'ติดพื้นที่นั่งส่วนกลางใต้แสงไฟประดับ' },
      { en: 'Water & metered utility hookup', th: 'มีจุดน้ำประปาและมิเตอร์ไฟฟ้าแยก' },
    ],
    image: '/img/market-evening-food.jpg',
  },
  {
    id: 'lease-05',
    code: 'K-B14',
    title: { en: 'Craft Alley Artisan Studio Stall', th: 'ล็อกงานคราฟต์และดีไซน์ โซน B' },
    brand: 'market',
    zone: { en: 'Ruamchok Market · Craft Alley', th: 'ตลาดรวมโชค · ตรอกงานคราฟต์' },
    sizeSqm: 24,
    idealFor: { en: 'Local Crafts, Ceramics, Apparel, Souvenirs', th: 'งานคราฟต์ เซรามิก เสื้อผ้า ของที่ระลึก' },
    availability: 'Available',
    rateLabel: { en: 'Flexible Monthly Demo Package', th: 'แพ็กเกจรายเดือนยืดหยุ่น (ตัวอย่าง)' },
    features: [
      { en: 'Shaded wooden canopy corridor', th: 'ทางเดินมีหลังคาไม้กันแดดกันฝน' },
      { en: 'Weekend workshop eligibility', th: 'ร่วมจัดเวิร์กชอปวันหยุดกับโครงการได้' },
    ],
    image: '/img/store-tech-lifestyle.jpg',
  },
  {
    id: 'lease-06',
    code: 'P-C01',
    title: { en: 'Seasonal Courtyard Pop-Up Deck', th: 'พื้นที่ป๊อปอัพชั่วคราว ลานกลางแจ้ง' },
    brand: 'mall',
    zone: { en: 'Connector Plaza (Mall & Market Bridge)', th: 'ลานเชื่อมมอลล์และตลาด' },
    sizeSqm: 36,
    idealFor: { en: 'Brand Activation, EV Showcase, Seasonal Pop-Up', th: 'บูธกิจกรรม โชว์เคสสินค้า ป๊อปอัพตามฤดูกาล' },
    availability: 'Coming Soon',
    rateLabel: { en: 'Weekly / Event Demo Term', th: 'รายสัปดาห์ / ตามช่วงกิจกรรม (ตัวอย่าง)' },
    features: [
      { en: 'High-visibility central pedestrian bridge', th: 'จุดผ่านหลักระหว่างมอลล์และตลาด' },
      { en: 'Event power & overnight security', th: 'รองรับไฟจัดงานและมี รปภ. 24 ชม.' },
    ],
    image: '/img/hero-ruamchok-mall.jpg',
  },
];
