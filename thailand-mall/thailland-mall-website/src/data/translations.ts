import { TranslationEntry } from '@/types/cms';

export const INITIAL_TRANSLATIONS: TranslationEntry[] = [
  // Navigation
  { key: 'nav.home', group: 'Navigation', en: 'Home', th: 'หน้าแรก' },
  { key: 'nav.mall', group: 'Navigation', en: 'Mall', th: 'มอลล์' },
  { key: 'nav.market', group: 'Navigation', en: 'Market', th: 'ตลาดรวมโชค' },
  { key: 'nav.stores', group: 'Navigation', en: 'Directory', th: 'ร้านค้า' },
  { key: 'nav.promotions', group: 'Navigation', en: 'Promotions', th: 'โปรโมชัน' },
  { key: 'nav.events', group: 'Navigation', en: 'Events', th: 'กิจกรรม' },
  { key: 'nav.leasing', group: 'Navigation', en: 'Leasing', th: 'เช่าพื้นที่' },
  { key: 'nav.about', group: 'Navigation', en: 'About', th: 'เกี่ยวกับเรา' },
  { key: 'nav.contact', group: 'Navigation', en: 'Contact Us', th: 'ติดต่อเรา' },
  { key: 'nav.visitUs', group: 'Navigation', en: 'Contact Us', th: 'ติดต่อเรา' },
  { key: 'nav.adminCms', group: 'Navigation', en: 'CMS Demo', th: 'ระบบจัดการ (เดโม)' },
  { key: 'nav.searchPlaceholder', group: 'Navigation', en: 'Search stores, promotions, or events...', th: 'ค้นหาร้านค้า โปรโมชัน หรือกิจกรรม...' },

  // Hero & Homepage (aligned with mockup)
  { key: 'home.heroTitle', group: 'Homepage', en: 'Ruamchok Mall & Market', th: 'รวมโชคมอลล์ และ ตลาดรวมโชค' },
  { key: 'home.heroTagline', group: 'Homepage', en: 'Shop · Dine · Enjoy · Together', th: 'ช้อป · ชิม · เพลิดเพลิน · ไปด้วยกัน' },
  { key: 'home.heroSubtitle', group: 'Homepage', en: "Chiang Mai's premier shopping and lifestyle destination. Discover curated retail, local culture, and culinary experiences.", th: 'จุดหมายแห่งการช้อปปิ้ง อาหารอร่อย วัฒนธรรมล้านนา และไลฟ์สไตล์ครบวงจรใจกลางเชียงใหม่' },
  { key: 'home.ctaMall', group: 'Homepage', en: 'Explore Our Brands', th: 'สำรวจจุดหมายของเรา' },
  { key: 'home.ctaMarket', group: 'Homepage', en: 'View Events', th: 'ดูกิจกรรมทั้งหมด' },
  { key: 'home.pillarShopping', group: 'Homepage', en: '100+ Stores & Boutiques', th: 'ร้านค้าและบูติกกว่า 100 ร้าน' },
  { key: 'home.pillarDining', group: 'Homepage', en: 'Dining Options', th: 'ร้านอาหารหลากหลายสไตล์' },
  { key: 'home.pillarEvents', group: 'Homepage', en: 'Exciting Events', th: 'กิจกรรมตลอดทั้งปี' },
  { key: 'home.pillarCommunity', group: 'Homepage', en: 'Convenient Parking', th: 'ที่จอดรถกว้างขวางสะดวกสบาย' },

  // Destination Selector
  { key: 'home.destKicker', group: 'Homepage', en: 'Two Unique Experiences. One Amazing Location.', th: 'สองเอกลักษณ์ที่แตกต่าง ในทำเลเดียวกัน' },
  { key: 'home.destTitle', group: 'Homepage', en: 'Discover Our Destinations', th: 'ค้นพบจุดหมายของเรา' },
  { key: 'home.mallCardTitle', group: 'Homepage', en: 'Ruamchok Mall', th: 'รวมโชคมอลล์' },
  { key: 'home.mallCardSubtitle', group: 'Homepage', en: 'Premium Shopping & Lifestyle', th: 'ช้อปปิ้งและไลฟ์สไตล์ระดับพรีเมียม' },
  { key: 'home.mallCardDesc', group: 'Homepage', en: 'Explore Mall', th: 'สำรวจรวมโชคมอลล์' },
  { key: 'home.marketCardTitle', group: 'Homepage', en: 'Ruamchok Market', th: 'ตลาดรวมโชค' },
  { key: 'home.marketCardSubtitle', group: 'Homepage', en: 'Local Charm & Unique Finds', th: 'เสน่ห์วิถีท้องถิ่นและของดีเชียงใหม่' },
  { key: 'home.marketCardDesc', group: 'Homepage', en: 'Explore Market', th: 'สำรวจตลาดรวมโชค' },

  // Newsletter Stay Updated
  { key: 'home.stayUpdatedTitle', group: 'Homepage', en: 'Stay Updated', th: 'ไม่พลาดทุกข่าวสาร' },
  { key: 'home.stayUpdatedDesc', group: 'Homepage', en: 'Get the latest events, promotions and more!', th: 'รับข้อมูลกิจกรรม โปรโมชัน และสิทธิพิเศษล่าสุดจากรวมโชค' },
  { key: 'home.subscribeBtn', group: 'Homepage', en: 'Subscribe', th: 'ติดตามข่าวสาร' },

  // Stores Section & Directory
  { key: 'stores.sectionTitle', group: 'Stores', en: 'Explore Our Stores', th: 'สำรวจร้านค้าและบริการ' },
  { key: 'stores.sectionSubtitle', group: 'Stores', en: 'Find your favourite stores at Ruamchok Mall & Market', th: 'ค้นหาร้านค้าแบรนด์ดัง ร้านอาหาร คาเฟ่ และบริการในรวมโชคมอลล์และตลาดรวมโชค' },
  { key: 'stores.viewAll', group: 'Stores', en: 'View All Stores', th: 'ดูร้านค้าทั้งหมด' },
  { key: 'stores.searchInput', group: 'Stores', en: 'Search for stores...', th: 'ค้นหาชื่อร้านค้า...' },
  { key: 'stores.demoNotice', group: 'Stores', en: 'Demonstration Directory: Sample tenant entries curated for prototype presentation.', th: 'ข้อมูลตัวอย่างสำหรับการสาธิต: รายชื่อร้านค้าและรายละเอียดในหน้านี้จัดทำขึ้นเพื่อแสดงระบบต้นแบบ' },
  { key: 'stores.allDestinations', group: 'Stores', en: 'All', th: 'ทั้งหมด' },
  { key: 'stores.allCategories', group: 'Stores', en: 'All', th: 'ทั้งหมด' },
  { key: 'stores.noResults', group: 'Stores', en: 'No stores match your current search or filters.', th: 'ไม่พบร้านค้าที่ตรงกับคำค้นหาหรือตัวกรองที่เลือก' },
  { key: 'stores.resetFilters', group: 'Stores', en: 'Reset Filters', th: 'ล้างตัวกรอง' },

  // Promotions
  { key: 'promos.sectionTitle', group: 'Promotions', en: 'Current Promotions', th: 'โปรโมชันและสิทธิพิเศษ' },
  { key: 'promos.sectionSubtitle', group: 'Promotions', en: 'Curated seasonal privileges, dining perks, and weekend market specials.', th: 'ข้อเสนอพิเศษประจำฤดูกาล สิทธิพิเศษร้านอาหาร และโปรโมชันประจำสัปดาห์' },
  { key: 'promos.exploreOffer', group: 'Promotions', en: 'Explore Offer', th: 'ดูรายละเอียดสิทธิ์' },
  { key: 'promos.viewAll', group: 'Promotions', en: 'All Promotions', th: 'ดูโปรโมชันทั้งหมด' },
  { key: 'promos.termsLabel', group: 'Promotions', en: 'Terms & Conditions', th: 'เงื่อนไขและข้อกำหนด' },

  // Events
  { key: 'events.sectionTitle', group: 'Events', en: 'Upcoming Events', th: 'กิจกรรมที่กำลังจะมาถึง' },
  { key: 'events.sectionSubtitle', group: 'Events', en: "Don't Miss What's Happening! Be part of our vibrant Chiang Mai community.", th: 'อย่าพลาดกิจกรรมสุดพิเศษ ร่วมเป็นส่วนหนึ่งของชุมชนเชียงใหม่ ณ รวมโชค' },
  { key: 'events.upcomingTab', group: 'Events', en: 'Upcoming', th: 'กำลังจะมาถึง' },
  { key: 'events.pastTab', group: 'Events', en: 'Past Events', th: 'กิจกรรมที่ผ่านมา' },
  { key: 'events.viewAll', group: 'Events', en: 'View All Events', th: 'ดูกิจกรรมทั้งหมด' },
  { key: 'events.learnMore', group: 'Events', en: 'Learn More', th: 'ดูรายละเอียด' },

  // Leasing
  { key: 'leasing.headline', group: 'Leasing', en: 'Grow Your Business in Chiang Mai', th: 'เติบโตธุรกิจของคุณในเชียงใหม่' },
  { key: 'leasing.subtitle', group: 'Leasing', en: 'Discover premium retail and commercial spaces in a prime location with steady daily footfall.', th: 'ค้นพบพื้นที่เช่าเชิงพาณิชย์คุณภาพในทำเลศักยภาพ พร้อมฐานลูกค้าประจำตลอดวัน' },
  { key: 'leasing.cta', group: 'Leasing', en: 'Enquire Now', th: 'สอบถามพื้นที่เช่า' },
  { key: 'leasing.exploreSpaces', group: 'Leasing', en: 'Explore Commercial Spaces', th: 'ดูพื้นที่เช่าว่าง' },

  // Community & Lifestyle
  { key: 'community.title', group: 'Community', en: 'A Complete Lifestyle Destination in Chiang Mai', th: 'จุดหมายแห่งไลฟ์สไตล์ครบวงจรใจกลางเชียงใหม่' },
  { key: 'community.subtitle', group: 'Community', en: 'Shopping, dining, cultural heritage, and neighbourhood connections thoughtfully brought together in one welcoming place.', th: 'ผสานการช้อปปิ้ง อาหารพื้นถิ่น ศิลปวัฒนธรรม และการใช้ชีวิตของชุมชนเชียงใหม่ไว้อย่างกลมกลืน' },

  // Common Labels
  { key: 'common.mall', group: 'Common', en: 'Ruamchok Mall', th: 'รวมโชคมอลล์' },
  { key: 'common.market', group: 'Common', en: 'Ruamchok Market', th: 'ตลาดรวมโชค' },
  { key: 'common.backToDirectory', group: 'Common', en: 'Back to Store Directory', th: 'กลับสู่สารบัญร้านค้า' },
  { key: 'common.backToEvents', group: 'Common', en: 'Back to Events', th: 'กลับสู่หน้ากิจกรรม' },
  { key: 'common.placeholderTag', group: 'Common', en: 'Demo Placeholder', th: 'ข้อมูลตัวอย่าง' },
  { key: 'common.submitSuccess', group: 'Common', en: 'Thank you. Your enquiry has been recorded in demonstration mode.', th: 'ขอบคุณสำหรับการติดต่อ ระบบได้บันทึกข้อมูลการสอบถามในโหมดสาธิตเรียบร้อยแล้ว' },
];
