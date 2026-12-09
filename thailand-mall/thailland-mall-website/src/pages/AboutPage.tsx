import { Compass, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  const { language, t } = useApp();
  const isTh = language === 'th';

  useDocumentTitle(
    isTh ? 'เกี่ยวกับเรา – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'About Us – Ruamchok Mall & Market',
    t('community.subtitle')
  );

  const values = [
    {
      icon: Compass,
      title: { en: 'Dual-Identity Harmony', th: 'ความลงตัวของสองเอกลักษณ์' },
      desc: {
        en: 'Preserving the curated comfort of a contemporary mall alongside the warmth and vitality of a Chiang Mai local market.',
        th: 'รักษาความสะดวกสบายทันสมัยของศูนย์การค้า ควบคู่กับความอบอุ่นและมีชีวิตชีวาของตลาดชุมชนเชียงใหม่',
      },
    },
    {
      icon: HeartHandshake,
      title: { en: 'Local Maker & Entrepreneur Support', th: 'สนับสนุนผู้ประกอบการและช่างฝีมือท้องถิ่น' },
      desc: {
        en: 'Providing stepping-stone kiosks, seasonal markets, and flagship mall suites for Northern Thai founders to grow.',
        th: 'เปิดโอกาสให้ผู้ประกอบการรายย่อย เกษตรกร และแบรนด์รุ่นใหม่ในภาคเหนือได้เติบโตไปด้วยกัน',
      },
    },
    {
      icon: Leaf,
      title: { en: 'Thoughtful Community Gathering', th: 'พื้นที่ส่วนกลางที่เป็นมิตรต่อชุมชนและสิ่งแวดล้อม' },
      desc: {
        en: 'Celebrating Lanna traditions with sustainable festivals, green courtyards, and family-friendly public plazas.',
        th: 'สืบสานประเพณีล้านนาผ่านกิจกรรมที่เป็นมิตรต่อสิ่งแวดล้อม ลานสีเขียว และพื้นที่สำหรับทุกช่วงวัย',
      },
    },
  ];

  return (
    <div>
      {/* About Hero */}
      <section className="relative bg-[#0F213E] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/about-chiang-mai-courtyard.jpg"
            alt={isTh ? 'ชุมชนและไลฟ์สไตล์เชียงใหม่ ณ รวมโชค' : 'Ruamchok community courtyard in Chiang Mai'}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1930]/95 via-[#0F213E]/78 to-[#0F213E]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-semibold text-[#F3E5AB]">
              {isTh ? 'เรื่องราวและวิสัยทัศน์ของเรา' : 'Our Story & Vision'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              {isTh
                ? 'เชื่อมโยงวิถีชีวิตเชียงใหม่ไว้ในสองจุดหมายที่เติมเต็มกัน'
                : 'Where Contemporary Chiang Mai Meets Local Market Soul'}
            </h1>
            <p className="text-base text-stone-200 leading-relaxed max-w-xl">
              {t('community.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Dual Destination Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#0F213E]">
              {isTh ? 'สองแบรนด์ หนึ่งจุดหมายสำหรับทุกวัน' : 'Two Distinct Destinations, One Seamless Visit'}
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              {isTh
                ? 'รวมโชคมอลล์ และตลาดรวมโชค ถูกออกแบบให้เป็นศูนย์กลางการใช้ชีวิตประจำวันของชาวเชียงใหม่และผู้มาเยือน ในตอนเช้าคุณสามารถเลือกซื้อผักผลไม้สดจากเกษตรกรท้องถิ่น จิบกาแฟพิเศษในห้องแอร์ที่โปร่งสบาย และปิดท้ายวันด้วยมื้อค่ำกับครอบครัวหรือเดินชมงานคราฟต์ใต้แสงโคม'
                : 'Ruamchok Mall and Ruamchok Market were envisioned side by side so visitors never have to choose between modern retail convenience and authentic Chiang Mai market character. Guests begin mornings with fresh highland produce, enjoy specialty coffee and curated shopping inside the Mall, and gather for twilight dining under warm market lanterns.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3">
              <img src="/img/logo-mall.svg" alt="Ruamchok Mall" className="h-9" />
              <p className="text-sm text-stone-600">
                {isTh
                  ? 'ศูนย์การค้า ร้านอาหาร คาเฟ่ คลินิกสุขภาพ และบริการไลฟ์สไตล์'
                  : 'Curated boutiques, specialty cafés, wellness studios, and family dining.'}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3">
              <img src="/img/logo-market.svg" alt="Ruamchok Market" className="h-9" />
              <p className="text-sm text-stone-600">
                {isTh
                  ? 'ตลาดสดคุณภาพ อาหารพื้นเมืองล้านนา และตรอกงานคราฟต์ชุมชน'
                  : 'Fresh produce hall, heritage Northern Thai dishes, and local artisan stalls.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-2 text-xs font-semibold text-[#B45309]">
            <Sparkles className="w-4 h-4" />
            <span>{isTh ? 'ค่านิยมหลักของโครงการ' : 'Our Guiding Pillars'}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <div key={i} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F213E] text-[#D4A037] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F213E]">{isTh ? val.title.th : val.title.en}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{isTh ? val.desc.th : val.desc.en}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destination Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-semibold text-[#0F213E] mb-8">
          {isTh ? 'บรรยากาศแห่งรวมโชค' : 'Life Across Ruamchok'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200">
            <SafeImage src="/img/hero-ruamchok-mall.jpg" alt="Ruamchok Mall exterior" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200">
            <SafeImage src="/img/mall-atrium-interior.jpg" alt="Ruamchok Mall atrium" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200">
            <SafeImage src="/img/market-evening-food.jpg" alt="Ruamchok Market evening" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
