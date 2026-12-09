import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { pickText } from '@/utils/localization';

interface LeasingEnquiryFormProps {
  preselectedSpaceCode?: string;
  compact?: boolean;
}

export function LeasingEnquiryForm({ preselectedSpaceCode = '', compact = false }: LeasingEnquiryFormProps) {
  const { cms, language, recordEnquiry, t } = useApp();
  const isTh = language === 'th';

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Food & Beverage');
  const [destination, setDestination] = useState('Ruamchok Mall');
  const [preferredSpace, setPreferredSpace] = useState(preselectedSpaceCode);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!contactPerson.trim() || !email.trim() || !message.trim() || (!compact && !businessName.trim())) {
      setError(
        isTh
          ? 'กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบถ้วน'
          : 'Please complete all required fields before submitting.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(isTh ? 'กรุณากรอกรูปแบบอีเมลให้ถูกต้อง' : 'Please enter a valid email address.');
      return;
    }

    recordEnquiry({
      type: 'leasing',
      name: contactPerson.trim(),
      organization: businessName.trim() || (isTh ? 'ผู้สนใจพื้นที่ธุรกิจ' : 'Prospective Tenant'),
      email: email.trim(),
      phone: phone.trim() || '[Not provided]',
      destination,
      subjectOrSpace: preferredSpace || category,
      message: message.trim(),
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto" />
        <h3 className="text-lg font-semibold text-stone-900">
          {isTh ? 'บันทึกข้อมูลการสอบถามเรียบร้อยแล้ว' : 'Leasing Enquiry Recorded (Demo Mode)'}
        </h3>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          {t('common.submitSuccess')}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setBusinessName('');
            setContactPerson('');
            setEmail('');
            setPhone('');
            setMessage('');
          }}
          className="inline-flex items-center px-4 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
        >
          {isTh ? 'ส่งข้อความใหม่อีกครั้ง' : 'Submit Another Enquiry'}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-4 text-stone-900"
    >
      <div>
        <h3 className="text-lg font-semibold text-[#0F213E]">
          {isTh ? 'แบบฟอร์มสอบถามพื้นที่เช่าธุรกิจ' : 'Business & Leasing Enquiry'}
        </h3>
        <p className="text-xs text-stone-500 mt-1">
          {isTh
            ? 'โหมดสาธิต: ข้อมูลที่ส่งจะถูกเก็บไว้ในแดชบอร์ดผู้ดูแลระบบภายในเบราว์เซอร์'
            : 'Demo mode: submissions are stored locally and viewable in the Admin CMS.'}
        </p>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {isTh ? 'ชื่อธุรกิจ / แบรนด์ *' : 'Business / Brand Name *'}
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder={isTh ? 'เช่น เชียงใหม่ คราฟต์ คาเฟ่' : 'e.g. Chiang Mai Craft Café'}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {isTh ? 'ประเภทธุรกิจ' : 'Business Category'}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            >
              <option value="Food & Beverage">{isTh ? 'อาหารและเครื่องดื่ม' : 'Food & Beverage'}</option>
              <option value="Fashion">{isTh ? 'แฟชั่นและเครื่องประดับ' : 'Fashion & Apparel'}</option>
              <option value="Lifestyle">{isTh ? 'ไลฟ์สไตล์และงานคราฟต์' : 'Lifestyle & Craft'}</option>
              <option value="Beauty & Wellness">{isTh ? 'ความงามและสุขภาพ' : 'Beauty & Wellness'}</option>
              <option value="Services & Clinic">{isTh ? 'คลินิกและบริการ' : 'Services & Clinic'}</option>
            </select>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">
            {isTh ? 'ชื่อผู้ติดต่อ *' : 'Contact Person *'}
          </label>
          <input
            type="text"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder={isTh ? 'ชื่อ-นามสกุล' : 'Full name'}
            className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">
            {isTh ? 'อีเมล *' : 'Email Address *'}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.example"
            className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
          />
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {isTh ? 'เบอร์โทรศัพท์' : 'Phone Number'}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="[Placeholder] 08x-xxx-xxxx"
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {isTh ? 'พื้นที่เป้าหมาย' : 'Interested Destination'}
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            >
              <option value="Ruamchok Mall">{t('common.mall')}</option>
              <option value="Ruamchok Market">{t('common.market')}</option>
              <option value="Both Destinations">{isTh ? 'ทั้งมอลล์และตลาด' : 'Both Destinations'}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {isTh ? 'ยูนิตที่สนใจ' : 'Preferred Space'}
            </label>
            <select
              value={preferredSpace}
              onChange={(e) => setPreferredSpace(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            >
              <option value="">{isTh ? 'ปรึกษาทีมงานแนะนำพื้นที่' : 'General / Recommend Space'}</option>
              {cms.leasingSpaces.map((sp) => (
                <option key={sp.id} value={sp.code}>
                  {sp.code} — {pickText(sp.title, language)} ({sp.sizeSqm} sqm)
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-stone-700 mb-1">
          {isTh ? 'รายละเอียดความต้องการ *' : 'Message *'}
        </label>
        <textarea
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isTh
              ? 'บอกเล่าคอนเซปต์ร้าน ขนาดพื้นที่ที่ต้องการ หรือช่วงเวลาเปิดร้าน...'
              : 'Share your concept, preferred unit size, or target opening timeline...'
          }
          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-sm font-semibold transition-colors cursor-pointer"
      >
        <span>{t('leasing.cta')}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
