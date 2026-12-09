import {
  ArrowLeft,
  Building2,
  Calendar,
  Edit3,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Plus,
  RotateCcw,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { STORE_CATEGORIES } from '@/data/stores';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import {
  BrandDestination,
  EventCategory,
  EventItem,
  LeasingSpace,
  MediaAsset,
  PageContentEntry,
  PromotionItem,
  StoreCategory,
  StoreItem,
  TranslationEntry,
} from '@/types/cms';
import { pickText } from '@/utils/localization';

type SidebarSection = 'overview' | 'catalog' | 'events' | 'leasing' | 'localization';

export function AdminDashboardPage() {
  const {
    cms,
    language,
    setLanguage,
    upsertStore,
    deleteStore,
    upsertPromotion,
    deletePromotion,
    upsertEvent,
    deleteEvent,
    upsertLeasingSpace,
    deleteLeasingSpace,
    updatePage,
    updateTranslation,
    addMediaAsset,
    deleteMediaAsset,
    resetDemoData,
  } = useApp();

  const isTh = language === 'th';

  useDocumentTitle(
    isTh ? 'ระบบจัดการเนื้อหา (เดโม) – รวมโชค' : 'CMS Demo Dashboard – Ruamchok Mall & Market'
  );

  const [section, setSection] = useState<SidebarSection>('overview');
  const [catalogTab, setCatalogTab] = useState<'stores' | 'promotions'>('stores');
  const [eventsTab, setEventsTab] = useState<'upcoming' | 'past'>('upcoming');
  const [leasingTab, setLeasingTab] = useState<'spaces' | 'pages' | 'enquiries'>('spaces');
  const [localTab, setLocalTab] = useState<'translations' | 'media'>('translations');

  // Modal editors
  const [editingStore, setEditingStore] = useState<StoreItem | null>(null);
  const [editingPromo, setEditingPromo] = useState<PromotionItem | null>(null);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [editingSpace, setEditingSpace] = useState<LeasingSpace | null>(null);
  const [editingPage, setEditingPage] = useState<PageContentEntry | null>(null);
  const [editingTrans, setEditingTrans] = useState<TranslationEntry | null>(null);
  const [newMediaOpen, setNewMediaOpen] = useState(false);

  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaPath, setMediaPath] = useState('/img/mall-atrium-interior.jpg');
  const [mediaCategory, setMediaCategory] = useState<MediaAsset['category']>('Mall');

  const sidebarItems: { id: SidebarSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: isTh ? 'ภาพรวมระบบ' : 'Overview', icon: LayoutDashboard },
    { id: 'catalog', label: isTh ? 'ร้านค้าและโปรโมชัน' : 'Stores & Promotions', icon: Store },
    { id: 'events', label: isTh ? 'กิจกรรมและคลังภาพ' : 'Events & Archive', icon: Calendar },
    { id: 'leasing', label: isTh ? 'พื้นที่เช่าและหน้าเว็บ' : 'Leasing & Pages', icon: Building2 },
    { id: 'localization', label: isTh ? 'ภาษาและสื่อ' : 'Language & Media', icon: Globe },
  ];

  const mallStoreCount = cms.stores.filter((s) => s.brand === 'mall').length;
  const marketStoreCount = cms.stores.filter((s) => s.brand === 'market').length;
  const upcomingEventsList = cms.events.filter((e) => e.status === 'upcoming');
  const pastEventsList = cms.events.filter((e) => e.status === 'past');

  const createEmptyStore = (): StoreItem => ({
    id: `store-${Date.now()}`,
    slug: `sample-store-${Date.now()}`,
    name: { en: '', th: '' },
    brand: 'mall',
    category: 'Lifestyle',
    subcategory: { en: 'Lifestyle & Retail', th: 'ไลฟ์สไตล์' },
    floorZone: { en: 'Ground Floor', th: 'ชั้น G' },
    unitNumber: 'M-G99',
    hours: { en: '10:00 AM – 9:00 PM', th: '10:00 – 21:00 น.' },
    phonePlaceholder: '[Placeholder] 053-000-999',
    description: { en: '', th: '' },
    signatureItems: [{ en: 'Featured Selection', th: 'สินค้าแนะนำ' }],
    image: '/img/mall-atrium-interior.jpg',
    featured: false,
    isDemoContent: true,
  });

  const createEmptyPromo = (): PromotionItem => ({
    id: `promo-${Date.now()}`,
    slug: `promo-${Date.now()}`,
    title: { en: '', th: '' },
    brand: 'mall',
    category: { en: 'Seasonal Offer', th: 'โปรโมชันประจำฤดูกาล' },
    storeName: { en: 'Participating Stores', th: 'ร้านค้าที่ร่วมรายการ' },
    summary: { en: '', th: '' },
    terms: [{ en: 'Demo promotional offer.', th: 'โปรโมชันตัวอย่างสำหรับการสาธิต' }],
    startDate: '2026-12-01',
    expiryDate: '2027-02-28',
    image: '/img/store-culinary-feast.jpg',
    featured: true,
  });

  const createEmptyEvent = (status: 'upcoming' | 'past'): EventItem => ({
    id: `evt-${Date.now()}`,
    slug: `event-${Date.now()}`,
    title: { en: '', th: '' },
    brand: 'mall',
    category: 'Cultural Festival',
    status,
    dateISO: status === 'upcoming' ? '2027-03-15' : '2026-09-10',
    displayDay: status === 'upcoming' ? '15' : '10',
    displayMonth: status === 'upcoming' ? 'MAR' : 'SEP',
    year: status === 'upcoming' ? 2027 : 2026,
    timeRange: { en: '4:00 PM – 9:00 PM', th: '16:00 – 21:00 น.' },
    location: { en: 'Ruamchok Fountain Plaza', th: 'ลานน้ำพุ รวมโชคมอลล์' },
    summary: { en: '', th: '' },
    fullDescription: { en: '', th: '' },
    highlights: [{ en: 'Community Showcase', th: 'กิจกรรมชุมชน' }],
    image: '/img/events-lanna-festival.jpg',
    galleryImages: ['/img/events-lanna-festival.jpg'],
    featured: false,
  });

  const createEmptySpace = (): LeasingSpace => ({
    id: `lease-${Date.now()}`,
    code: `U-${Math.floor(100 + Math.random() * 899)}`,
    title: { en: '', th: '' },
    brand: 'mall',
    zone: { en: 'Ruamchok Mall · 1st Floor', th: 'รวมโชคมอลล์ · ชั้น 1' },
    sizeSqm: 60,
    idealFor: { en: 'Retail or Café', th: 'ร้านค้าหรือคาเฟ่' },
    availability: 'Available',
    rateLabel: { en: 'Demo Rate · Request Proposal', th: 'อัตราตัวอย่าง' },
    features: [{ en: 'High footfall corridor', th: 'ใกล้ทางเดินหลัก' }],
    image: '/img/leasing-commercial-space.jpg',
  });

  const handleSaveStore = (e: FormEvent) => {
    e.preventDefault();
    if (!editingStore || !editingStore.name.en.trim()) return;
    upsertStore({
      ...editingStore,
      name: {
        en: editingStore.name.en.trim(),
        th: editingStore.name.th.trim() || editingStore.name.en.trim(),
      },
      slug:
        editingStore.slug ||
        editingStore.name.en
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
    });
    setEditingStore(null);
  };

  const handleSavePromo = (e: FormEvent) => {
    e.preventDefault();
    if (!editingPromo || !editingPromo.title.en.trim()) return;
    upsertPromotion({
      ...editingPromo,
      title: {
        en: editingPromo.title.en.trim(),
        th: editingPromo.title.th.trim() || editingPromo.title.en.trim(),
      },
    });
    setEditingPromo(null);
  };

  const handleSaveEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!editingEvent || !editingEvent.title.en.trim()) return;
    upsertEvent({
      ...editingEvent,
      title: {
        en: editingEvent.title.en.trim(),
        th: editingEvent.title.th.trim() || editingEvent.title.en.trim(),
      },
    });
    setEditingEvent(null);
  };

  const handleSaveSpace = (e: FormEvent) => {
    e.preventDefault();
    if (!editingSpace || !editingSpace.title.en.trim()) return;
    upsertLeasingSpace({
      ...editingSpace,
      title: {
        en: editingSpace.title.en.trim(),
        th: editingSpace.title.th.trim() || editingSpace.title.en.trim(),
      },
    });
    setEditingSpace(null);
  };

  const handleAddMedia = (e: FormEvent) => {
    e.preventDefault();
    if (!mediaTitle.trim() || !mediaPath.trim()) return;
    addMediaAsset({
      id: `med-${Date.now()}`,
      title: mediaTitle.trim(),
      path: mediaPath.trim(),
      category: mediaCategory,
      dimensions: 'Custom Asset',
      notes: 'Added in CMS demo',
    });
    setMediaTitle('');
    setNewMediaOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col lg:flex-row">
      {/* Left Sidebar (5 Logical Sections) */}
      <aside className="w-full lg:w-64 bg-[#0F213E] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white">Ruamchok CMS</p>
              <p className="text-[11px] text-[#F3E5AB]">Frontend Demo Console</p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs text-stone-300 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isTh ? 'หน้าเว็บ' : 'Site'}</span>
            </Link>
          </div>

          <nav className="p-3 space-y-1" aria-label="CMS Sidebar">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4A037] text-[#0F213E] font-semibold'
                      : 'text-stone-200 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-300">
            <span>{isTh ? 'ภาษา' : 'Language'}</span>
            <div className="inline-flex rounded bg-white/10 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded cursor-pointer ${language === 'en' ? 'bg-[#D4A037] text-[#0F213E] font-semibold' : ''}`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('th')}
                className={`px-2 py-0.5 rounded cursor-pointer ${language === 'th' ? 'bg-[#D4A037] text-[#0F213E] font-semibold' : ''}`}
              >
                TH
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 text-xs text-stone-200 hover:bg-white/10 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isTh ? 'รีเซ็ตข้อมูลตัวอย่าง' : 'Reset Demo Data'}</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Demo Notice Bar */}
        <div className="bg-white border-b border-stone-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-semibold text-[#0F213E]">
              {sidebarItems.find((s) => s.id === section)?.label}
            </h1>
            <p className="text-xs text-stone-500">
              {isTh
                ? 'ระบบสาธิตการจัดการข้อมูลส่วนหน้า (บันทึกในเบราว์เซอร์เท่านั้น ไม่ได้เชื่อมต่อฐานข้อมูลจริง)'
                : 'Frontend CMS demonstration — edits persist locally in browser storage and update the public prototype.'}
            </p>
          </div>
          <Link
            to="/stores"
            className="text-xs font-semibold text-[#0F213E] hover:text-[#B45309] underline underline-offset-4 whitespace-nowrap"
          >
            {isTh ? 'ดูผลลัพธ์บนหน้าเว็บไซต์ →' : 'Preview Live Site →'}
          </Link>
        </div>

        <div className="p-6 max-w-6xl w-full space-y-6">
          {/* SECTION 1: OVERVIEW */}
          {section === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-stone-200 p-5">
                  <p className="text-xs text-stone-500">{isTh ? 'ร้านค้าทั้งหมด' : 'Total Stores'}</p>
                  <p className="font-mono text-3xl font-semibold text-[#0F213E] mt-1 tabular-nums">
                    {cms.stores.length}
                  </p>
                  <p className="text-xs text-stone-500 mt-1 tabular-nums">
                    Mall {mallStoreCount} · Market {marketStoreCount}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-5">
                  <p className="text-xs text-stone-500">{isTh ? 'โปรโมชันที่ใช้งานอยู่' : 'Active Promotions'}</p>
                  <p className="font-mono text-3xl font-semibold text-[#0F213E] mt-1 tabular-nums">
                    {cms.promotions.length}
                  </p>
                  <p className="text-xs text-stone-500 mt-1">EN &amp; TH Ready</p>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-5">
                  <p className="text-xs text-stone-500">{isTh ? 'กิจกรรมและคลังภาพ' : 'Events & Archive'}</p>
                  <p className="font-mono text-3xl font-semibold text-[#0F213E] mt-1 tabular-nums">
                    {cms.events.length}
                  </p>
                  <p className="text-xs text-stone-500 mt-1 tabular-nums">
                    {upcomingEventsList.length} Upcoming · {pastEventsList.length} Past
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-5">
                  <p className="text-xs text-stone-500">{isTh ? 'ยูนิตเช่าและคำขอ' : 'Leasing Units'}</p>
                  <p className="font-mono text-3xl font-semibold text-[#0F213E] mt-1 tabular-nums">
                    {cms.leasingSpaces.length}
                  </p>
                  <p className="text-xs text-stone-500 mt-1 tabular-nums">
                    {cms.enquiries.length} {isTh ? 'ข้อความที่ส่งเข้ามา' : 'Demo Enquiries'}
                  </p>
                </div>
              </div>

              {/* Destination Distribution Bar */}
              <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4">
                <h2 className="text-sm font-semibold text-[#0F213E]">
                  {isTh ? 'สัดส่วนร้านค้าระหว่างมอลล์และตลาด' : 'Tenant Distribution Across Destinations'}
                </h2>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-[#0F213E]">Ruamchok Mall</span>
                      <span className="font-mono tabular-nums">{mallStoreCount} stores</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full bg-[#0F213E]"
                        style={{ width: `${(mallStoreCount / Math.max(cms.stores.length, 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-[#B45309]">Ruamchok Market</span>
                      <span className="font-mono tabular-nums">{marketStoreCount} stalls</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full bg-[#B45309]"
                        style={{ width: `${(marketStoreCount / Math.max(cms.stores.length, 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: STORES & PROMOTIONS */}
          {section === 'catalog' && (
            <div className="space-y-5">
              {/* Side-by-side Horizontal Tabs */}
              <div className="flex items-center justify-between gap-4 border-b border-stone-200">
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setCatalogTab('stores')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                      catalogTab === 'stores'
                        ? 'border-[#0F213E] text-[#0F213E]'
                        : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'จัดการร้านค้า' : 'Manage Stores'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatalogTab('promotions')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                      catalogTab === 'promotions'
                        ? 'border-[#0F213E] text-[#0F213E]'
                        : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'จัดการโปรโมชัน' : 'Manage Promotions'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    catalogTab === 'stores'
                      ? setEditingStore(createEmptyStore())
                      : setEditingPromo(createEmptyPromo())
                  }
                  className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{catalogTab === 'stores' ? 'Add Store' : 'Add Promotion'}</span>
                </button>
              </div>

              {catalogTab === 'stores' ? (
                <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Store Name</th>
                        <th className="px-4 py-3 font-medium">Destination</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Unit</th>
                        <th className="px-4 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {cms.stores.map((store) => (
                        <tr key={store.id} className="hover:bg-stone-50">
                          <td className="px-4 py-3 font-medium text-stone-900">
                            {pickText(store.name, language)}
                          </td>
                          <td className="px-4 py-3 text-xs text-stone-600">
                            {store.brand === 'mall' ? 'Ruamchok Mall' : 'Ruamchok Market'}
                          </td>
                          <td className="px-4 py-3 text-xs text-stone-600">{store.category}</td>
                          <td className="px-4 py-3 text-xs font-mono tabular-nums text-stone-600">
                            {store.unitNumber}
                          </td>
                          <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setEditingStore(store)}
                              aria-label="Edit store"
                              className="p-1.5 rounded text-stone-600 hover:bg-stone-100 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteStore(store.id)}
                              aria-label="Delete store"
                              className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Promotion Title</th>
                        <th className="px-4 py-3 font-medium">Destination</th>
                        <th className="px-4 py-3 font-medium">Validity</th>
                        <th className="px-4 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {cms.promotions.map((promo) => (
                        <tr key={promo.id} className="hover:bg-stone-50">
                          <td className="px-4 py-3 font-medium text-stone-900">
                            {pickText(promo.title, language)}
                          </td>
                          <td className="px-4 py-3 text-xs text-stone-600 uppercase">{promo.brand}</td>
                          <td className="px-4 py-3 text-xs font-mono tabular-nums text-stone-600">
                            {promo.startDate} → {promo.expiryDate}
                          </td>
                          <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setEditingPromo(promo)}
                              aria-label="Edit promotion"
                              className="p-1.5 rounded text-stone-600 hover:bg-stone-100 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deletePromotion(promo.id)}
                              aria-label="Delete promotion"
                              className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* SECTION 3: EVENTS & ARCHIVE */}
          {section === 'events' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-stone-200">
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setEventsTab('upcoming')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                      eventsTab === 'upcoming'
                        ? 'border-[#0F213E] text-[#0F213E]'
                        : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'กิจกรรมที่กำลังจะมาถึง' : 'Upcoming Events'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventsTab('past')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                      eventsTab === 'past'
                        ? 'border-[#0F213E] text-[#0F213E]'
                        : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'คลังกิจกรรมที่ผ่านมา' : 'Past Event Archive'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setEditingEvent(createEmptyEvent(eventsTab))}
                  className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{eventsTab === 'upcoming' ? 'Add Event' : 'Add Archive Entry'}</span>
                </button>
              </div>

              <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Event Title</th>
                      <th className="px-4 py-3 font-medium">Destination</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {(eventsTab === 'upcoming' ? upcomingEventsList : pastEventsList).map((evt) => (
                      <tr key={evt.id} className="hover:bg-stone-50">
                        <td className="px-4 py-3 font-medium text-stone-900">
                          {pickText(evt.title, language)}
                        </td>
                        <td className="px-4 py-3 text-xs text-stone-600">
                          {evt.brand === 'mall' ? 'Mall' : 'Market'}
                        </td>
                        <td className="px-4 py-3 text-xs text-stone-600">{evt.category}</td>
                        <td className="px-4 py-3 text-xs font-mono tabular-nums text-stone-600">
                          {evt.dateISO}
                        </td>
                        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingEvent(evt)}
                            aria-label="Edit event"
                            className="p-1.5 rounded text-stone-600 hover:bg-stone-100 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEvent(evt.id)}
                            aria-label="Delete event"
                            className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 4: LEASING & PAGES */}
          {section === 'leasing' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-stone-200">
                <div className="flex items-center gap-6 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() => setLeasingTab('spaces')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 whitespace-nowrap cursor-pointer ${
                      leasingTab === 'spaces' ? 'border-[#0F213E] text-[#0F213E]' : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'พื้นที่เช่าเชิงพาณิชย์' : 'Leasing Spaces'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeasingTab('pages')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 whitespace-nowrap cursor-pointer ${
                      leasingTab === 'pages' ? 'border-[#0F213E] text-[#0F213E]' : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'จัดการหน้าเว็บไซต์' : 'Manage Pages'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeasingTab('enquiries')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 whitespace-nowrap cursor-pointer ${
                      leasingTab === 'enquiries' ? 'border-[#0F213E] text-[#0F213E]' : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? `ข้อความสอบถาม (${cms.enquiries.length})` : `Enquiries (${cms.enquiries.length})`}
                  </button>
                </div>

                {leasingTab === 'spaces' && (
                  <button
                    type="button"
                    onClick={() => setEditingSpace(createEmptySpace())}
                    className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Space</span>
                  </button>
                )}
              </div>

              {leasingTab === 'spaces' && (
                <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Unit</th>
                        <th className="px-4 py-3 font-medium">Title</th>
                        <th className="px-4 py-3 font-medium">Destination</th>
                        <th className="px-4 py-3 font-medium">Size</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {cms.leasingSpaces.map((sp) => (
                        <tr key={sp.id} className="hover:bg-stone-50">
                          <td className="px-4 py-3 font-mono text-xs font-semibold">{sp.code}</td>
                          <td className="px-4 py-3 font-medium">{pickText(sp.title, language)}</td>
                          <td className="px-4 py-3 text-xs text-stone-600">{sp.brand}</td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums">{sp.sizeSqm} sqm</td>
                          <td className="px-4 py-3 text-xs text-[#0F766E] font-medium">{sp.availability}</td>
                          <td className="px-4 py-3 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => setEditingSpace(sp)}
                              aria-label="Edit space"
                              className="p-1.5 rounded text-stone-600 hover:bg-stone-100 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteLeasingSpace(sp.id)}
                              aria-label="Delete space"
                              className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {leasingTab === 'pages' && (
                <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Route</th>
                        <th className="px-4 py-3 font-medium">SEO Title</th>
                        <th className="px-4 py-3 font-medium">Updated</th>
                        <th className="px-4 py-3 font-medium text-right">Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {cms.pages.map((pg) => (
                        <tr key={pg.id} className="hover:bg-stone-50">
                          <td className="px-4 py-3 font-mono text-xs text-[#0F213E]">{pg.route}</td>
                          <td className="px-4 py-3 font-medium">{pickText(pg.title, language)}</td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-stone-500">{pg.updatedAt}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setEditingPage(pg)}
                              className="px-3 py-1 rounded border border-stone-300 text-xs font-medium hover:bg-stone-50 cursor-pointer"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {leasingTab === 'enquiries' && (
                <div className="bg-white rounded-xl border border-stone-200 p-5">
                  {cms.enquiries.length === 0 ? (
                    <p className="text-sm text-stone-500 text-center py-8">
                      {isTh
                        ? 'ยังไม่มีรายการส่งฟอร์มในเซสชันนี้ ลองส่งแบบฟอร์มจากหน้า Leasing หรือ Contact'
                        : 'No demo enquiries recorded yet. Submit a form on the Leasing or Contact page to inspect it here.'}
                    </p>
                  ) : (
                    <div className="divide-y divide-stone-100">
                      {cms.enquiries.map((enq) => (
                        <div key={enq.id} className="py-4 space-y-1">
                          <div className="flex items-center justify-between text-xs text-stone-500">
                            <span className="font-semibold text-[#0F213E] uppercase">{enq.type}</span>
                            <span className="font-mono tabular-nums">{enq.submittedAt.slice(0, 10)}</span>
                          </div>
                          <p className="text-sm font-semibold text-stone-900">
                            {enq.name} {enq.organization ? `(${enq.organization})` : ''} · {enq.destination}
                          </p>
                          <p className="text-xs text-stone-600">
                            {enq.email} · {enq.phone} · Space/Subject: {enq.subjectOrSpace}
                          </p>
                          <p className="text-sm text-stone-700 pt-1">{enq.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* SECTION 5: LANGUAGE & MEDIA */}
          {section === 'localization' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-stone-200">
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setLocalTab('translations')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
                      localTab === 'translations' ? 'border-[#0F213E] text-[#0F213E]' : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'จัดการคำแปล EN / TH' : 'Language Content (EN / TH)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocalTab('media')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
                      localTab === 'media' ? 'border-[#0F213E] text-[#0F213E]' : 'border-transparent text-stone-500'
                    }`}
                  >
                    {isTh ? 'คลังสื่อและรูปภาพ' : 'Media Library'}
                  </button>
                </div>

                {localTab === 'media' && (
                  <button
                    type="button"
                    onClick={() => setNewMediaOpen(true)}
                    className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Register Media</span>
                  </button>
                )}
              </div>

              {localTab === 'translations' ? (
                <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-xs text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Key</th>
                        <th className="px-4 py-3 font-medium">English</th>
                        <th className="px-4 py-3 font-medium">Thai (ภาษาไทย)</th>
                        <th className="px-4 py-3 font-medium text-right">Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {cms.translations.map((entry) => (
                        <tr key={entry.key} className="hover:bg-stone-50">
                          <td className="px-4 py-3 font-mono text-xs text-stone-500 whitespace-nowrap">{entry.key}</td>
                          <td className="px-4 py-3 text-xs text-stone-800 max-w-xs truncate">{entry.en}</td>
                          <td className="px-4 py-3 text-xs text-stone-800 max-w-xs truncate">{entry.th}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setEditingTrans(entry)}
                              className="px-2.5 py-1 rounded border border-stone-300 text-xs hover:bg-stone-100 cursor-pointer"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {cms.mediaAssets.map((asset) => (
                    <div key={asset.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
                      <div className="aspect-[16/10] bg-stone-100">
                        <SafeImage src={asset.path} alt={asset.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-stone-500">
                            {asset.category} · {asset.dimensions}
                          </p>
                          <p className="text-sm font-semibold text-stone-900">{asset.title}</p>
                          <p className="text-xs font-mono text-stone-500 truncate mt-1">{asset.path}</p>
                        </div>
                        <div className="flex justify-end pt-2 border-t border-stone-100">
                          <button
                            type="button"
                            onClick={() => deleteMediaAsset(asset.id)}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Store Editor Modal */}
      {editingStore && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStore}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Store Entry</h3>
              <button type="button" onClick={() => setEditingStore(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Name (EN)</label>
                <input
                  required
                  value={editingStore.name.en}
                  onChange={(e) => setEditingStore({ ...editingStore, name: { ...editingStore.name, en: e.target.value } })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Name (TH)</label>
                <input
                  value={editingStore.name.th}
                  onChange={(e) => setEditingStore({ ...editingStore, name: { ...editingStore.name, th: e.target.value } })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Brand</label>
                <select
                  value={editingStore.brand}
                  onChange={(e) => setEditingStore({ ...editingStore, brand: e.target.value as BrandDestination })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  <option value="mall">Mall</option>
                  <option value="market">Market</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select
                  value={editingStore.category}
                  onChange={(e) => setEditingStore({ ...editingStore, category: e.target.value as StoreCategory })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  {STORE_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.id}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Unit</label>
                <input
                  value={editingStore.unitNumber}
                  onChange={(e) => setEditingStore({ ...editingStore, unitNumber: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Description (EN)</label>
              <textarea
                rows={2}
                value={editingStore.description.en}
                onChange={(e) =>
                  setEditingStore({ ...editingStore, description: { ...editingStore.description, en: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Description (TH)</label>
              <textarea
                rows={2}
                value={editingStore.description.th}
                onChange={(e) =>
                  setEditingStore({ ...editingStore, description: { ...editingStore.description, th: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingStore(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Store
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Promotion Editor Modal */}
      {editingPromo && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleSavePromo} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Promotion Entry</h3>
              <button type="button" onClick={() => setEditingPromo(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (EN)</label>
              <input
                required
                value={editingPromo.title.en}
                onChange={(e) => setEditingPromo({ ...editingPromo, title: { ...editingPromo.title, en: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (TH)</label>
              <input
                value={editingPromo.title.th}
                onChange={(e) => setEditingPromo({ ...editingPromo, title: { ...editingPromo.title, th: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Start Date</label>
                <input
                  type="date"
                  value={editingPromo.startDate}
                  onChange={(e) => setEditingPromo({ ...editingPromo, startDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Expiry Date</label>
                <input
                  type="date"
                  value={editingPromo.expiryDate}
                  onChange={(e) => setEditingPromo({ ...editingPromo, expiryDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Summary (EN)</label>
              <textarea
                rows={2}
                value={editingPromo.summary.en}
                onChange={(e) => setEditingPromo({ ...editingPromo, summary: { ...editingPromo.summary, en: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingPromo(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Promotion
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Event Editor Modal */}
      {editingEvent && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveEvent} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Event Entry</h3>
              <button type="button" onClick={() => setEditingEvent(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (EN)</label>
              <input
                required
                value={editingEvent.title.en}
                onChange={(e) => setEditingEvent({ ...editingEvent, title: { ...editingEvent.title, en: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (TH)</label>
              <input
                value={editingEvent.title.th}
                onChange={(e) => setEditingEvent({ ...editingEvent, title: { ...editingEvent.title, th: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Brand</label>
                <select
                  value={editingEvent.brand}
                  onChange={(e) => setEditingEvent({ ...editingEvent, brand: e.target.value as BrandDestination })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  <option value="mall">Mall</option>
                  <option value="market">Market</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select
                  value={editingEvent.category}
                  onChange={(e) => setEditingEvent({ ...editingEvent, category: e.target.value as EventCategory })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  <option value="Cultural Festival">Cultural Festival</option>
                  <option value="Food & Culinary">Food &amp; Culinary</option>
                  <option value="Live Music">Live Music</option>
                  <option value="Community & Craft">Community &amp; Craft</option>
                  <option value="Seasonal Market">Seasonal Market</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={editingEvent.dateISO}
                  onChange={(e) => setEditingEvent({ ...editingEvent, dateISO: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Summary (EN)</label>
              <textarea
                rows={2}
                value={editingEvent.summary.en}
                onChange={(e) => setEditingEvent({ ...editingEvent, summary: { ...editingEvent.summary, en: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingEvent(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Event
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Leasing Space Editor Modal */}
      {editingSpace && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveSpace} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Leasing Space</h3>
              <button type="button" onClick={() => setEditingSpace(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Title (EN)</label>
                <input
                  required
                  value={editingSpace.title.en}
                  onChange={(e) => setEditingSpace({ ...editingSpace, title: { ...editingSpace.title, en: e.target.value } })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Unit Code</label>
                <input
                  required
                  value={editingSpace.code}
                  onChange={(e) => setEditingSpace({ ...editingSpace, code: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Brand</label>
                <select
                  value={editingSpace.brand}
                  onChange={(e) => setEditingSpace({ ...editingSpace, brand: e.target.value as BrandDestination })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  <option value="mall">Mall</option>
                  <option value="market">Market</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Size (sqm)</label>
                <input
                  type="number"
                  value={editingSpace.sizeSqm}
                  onChange={(e) => setEditingSpace({ ...editingSpace, sizeSqm: Number(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select
                  value={editingSpace.availability}
                  onChange={(e) =>
                    setEditingSpace({
                      ...editingSpace,
                      availability: e.target.value as LeasingSpace['availability'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
                >
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingSpace(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Space
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Page Editor Modal */}
      {editingPage && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePage({ ...editingPage, updatedAt: new Date().toISOString().slice(0, 10) });
              setEditingPage(null);
            }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Edit Page ({editingPage.route})</h3>
              <button type="button" onClick={() => setEditingPage(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (EN)</label>
              <input
                value={editingPage.title.en}
                onChange={(e) => setEditingPage({ ...editingPage, title: { ...editingPage.title, en: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Title (TH)</label>
              <input
                value={editingPage.title.th}
                onChange={(e) => setEditingPage({ ...editingPage, title: { ...editingPage.title, th: e.target.value } })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingPage(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Page
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Translation Editor Modal */}
      {editingTrans && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateTranslation(editingTrans);
              setEditingTrans(null);
            }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono font-semibold text-[#0F213E]">{editingTrans.key}</h3>
              <button type="button" onClick={() => setEditingTrans(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">English Copy</label>
              <textarea
                rows={2}
                value={editingTrans.en}
                onChange={(e) => setEditingTrans({ ...editingTrans, en: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Thai Copy (ภาษาไทย)</label>
              <textarea
                rows={2}
                value={editingTrans.th}
                onChange={(e) => setEditingTrans({ ...editingTrans, th: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingTrans(null)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Copy
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Register Media Modal */}
      {newMediaOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleAddMedia} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0F213E]">Register Media Asset</h3>
              <button type="button" onClick={() => setNewMediaOpen(false)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Asset Title</label>
              <input
                required
                value={mediaTitle}
                onChange={(e) => setMediaTitle(e.target.value)}
                placeholder="e.g. Songkran Plaza Banner"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Root-Relative Public Path</label>
              <input
                required
                value={mediaPath}
                onChange={(e) => setMediaPath(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select
                value={mediaCategory}
                onChange={(e) => setMediaCategory(e.target.value as MediaAsset['category'])}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm bg-white"
              >
                <option value="Hero">Hero</option>
                <option value="Mall">Mall</option>
                <option value="Market">Market</option>
                <option value="Stores">Stores</option>
                <option value="Promotions">Promotions</option>
                <option value="Events">Events</option>
                <option value="Leasing">Leasing</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setNewMediaOpen(false)} className="px-4 py-2 rounded-lg border text-xs cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer">
                Save Asset
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
