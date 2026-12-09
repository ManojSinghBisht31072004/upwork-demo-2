import { ArrowRight, CheckCircle2, Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SafeImage } from '@/components/SafeImage';
import { SITE_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ContactPage() {
  const { language, recordEnquiry, t } = useApp();
  const isTh = language === 'th';

  useDocumentTitle(
    isTh ? 'ติดต่อเรา – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'Contact Us – Ruamchok Mall & Market',
    SITE_CONFIG.contactPlaceholders.addressEn
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('Ruamchok Mall');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(isTh ? 'กรุณากรอกชื่อ อีเมล และข้อความ' : 'Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(isTh ? 'กรุณากรอกอีเมลให้ถูกต้อง' : 'Please enter a valid email address.');
      return;
    }
    recordEnquiry({
      type: 'contact',
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '[Not provided]',
      destination,
      subjectOrSpace: `Contact (${destination})`,
      message: message.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div id="visit">
      {/* Golden-hour Chiang Mai Temple Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/contact-doi-suthep-temple.jpg"
            alt={isTh ? 'วัดพระธาตุดอยสุเทพ เชียงใหม่ ยามเย็น' : 'Golden-hour temple architecture in Chiang Mai'}
            loading="eager"
            className="w-full h-full object-cover saturate-[1.32] brightness-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/26 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {isTh ? 'ติดต่อเรา' : 'Contact Us'}
            </h1>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              {isTh ? 'เรายินดีรับฟังและให้ข้อมูลทุกคำถามของคุณ' : "We'd love to hear from you"}
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Location + Form Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Map + Location & Demo Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
              <SafeImage
                src="/img/contact-location-map.svg"
                alt="Ruamchok Chiang Mai Stylized Location Map"
                className="w-full h-auto"
              />
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-xl font-semibold text-[#0F213E]">
                  {isTh ? 'ที่ตั้งและข้อมูลติดต่อ' : 'Our Location'}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold text-[#B45309]">
                  {t('common.placeholderTag')}
                </span>
              </div>

              <div className="space-y-3 text-sm text-stone-700">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0F213E] shrink-0 mt-1" />
                  <span>{isTh ? SITE_CONFIG.contactPlaceholders.addressTh : SITE_CONFIG.contactPlaceholders.addressEn}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0F213E] shrink-0 mt-1" />
                  <span className="space-y-0.5 tabular-nums">
                    <span className="block">{SITE_CONFIG.contactPlaceholders.mallPhone} ({t('common.mall')})</span>
                    <span className="block text-xs text-stone-500">{SITE_CONFIG.contactPlaceholders.marketPhone} ({t('common.market')})</span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0F213E] shrink-0 mt-1" />
                  <span className="space-y-0.5">
                    <span className="block">{SITE_CONFIG.contactPlaceholders.mallEmail}</span>
                    <span className="block text-xs text-stone-500">{SITE_CONFIG.contactPlaceholders.marketEmail}</span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D4A037] shrink-0 mt-1" />
                  <span className="space-y-0.5 text-xs text-stone-600">
                    <span className="block">{isTh ? SITE_CONFIG.contactPlaceholders.mallHoursTh : SITE_CONFIG.contactPlaceholders.mallHoursEn}</span>
                    <span className="block">{isTh ? SITE_CONFIG.contactPlaceholders.marketHoursTh : SITE_CONFIG.contactPlaceholders.marketHoursEn}</span>
                  </span>
                </p>
              </div>

              {/* Social Links Row matching Mockup */}
              <div className="pt-3 border-t border-stone-100 flex items-center gap-3">
                <a
                  href="#visit"
                  aria-label="Facebook (Placeholder)"
                  className="w-9 h-9 rounded-full bg-[#0F213E] hover:bg-[#1B3358] text-white flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#visit"
                  aria-label="Instagram (Placeholder)"
                  className="w-9 h-9 rounded-full bg-[#0F213E] hover:bg-[#1B3358] text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#visit"
                  aria-label="YouTube (Placeholder)"
                  className="w-9 h-9 rounded-full bg-[#0F213E] hover:bg-[#1B3358] text-white flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contactPlaceholders.mallEmail}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-[#0F213E] hover:bg-[#1B3358] text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form matching Mockup */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#0F766E] mx-auto" />
                <h2 className="text-xl font-semibold text-[#0F213E]">
                  {isTh ? 'ส่งข้อความเรียบร้อยแล้ว' : 'Message Recorded (Demo Mode)'}
                </h2>
                <p className="text-sm text-stone-600 max-w-md mx-auto">{t('common.submitSuccess')}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-[#0F213E] hover:bg-stone-50 cursor-pointer"
                >
                  {isTh ? 'ส่งข้อความใหม่' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-5 shadow-xs"
              >
                <div>
                  <h2 className="text-xl font-semibold text-[#0F213E]">
                    {isTh ? 'ส่งข้อความถึงเรา' : 'Send Us a Message'}
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    {isTh
                      ? 'ข้อมูลนี้ถูกบันทึกในโหมดสาธิตเพื่อการทดสอบระบบต้นแบบเท่านั้น'
                      : 'Enquiries are recorded locally in prototype demo mode.'}
                  </p>
                </div>

                {error && (
                  <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {isTh ? 'ชื่อ-นามสกุล *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isTh ? 'ระบุชื่อของคุณ' : 'Your Name'}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {isTh ? 'อีเมล *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {isTh ? 'เบอร์โทรศัพท์ (ไม่บังคับ)' : 'Phone Number (Optional)'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="[Placeholder]"
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {isTh ? 'แผนกที่ติดต่อ' : 'Destination Desk'}
                    </label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
                    >
                      <option value="Ruamchok Mall">{t('common.mall')}</option>
                      <option value="Ruamchok Market">{t('common.market')}</option>
                      <option value="Events & Sponsorship">{isTh ? 'ฝ่ายกิจกรรมและผู้สนับสนุน' : 'Events & Sponsorship'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {isTh ? 'ข้อความ *' : 'Your Message *'}
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isTh ? 'พิมพ์ข้อความของคุณที่นี่...' : 'Tell us how we can help...'}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-sm font-semibold cursor-pointer transition-colors shadow-xs"
                >
                  <span>{isTh ? 'ส่งข้อความ' : 'Send Message'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
