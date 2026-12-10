import { Link } from 'react-router-dom';
import { downloadOwnerPacket } from '../utils/downloads';

interface LightCtaProps {
  title: string;
  description: string;
  buttonLabel?: string;
  to?: string;
}

export function LightConsultationCta({
  title,
  description,
  buttonLabel = 'Book an owner consultation',
  to = '/contact',
}: LightCtaProps) {
  return (
    <section className="bg-[#F4F5F7] border-t border-[#E3E6EC]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-[#141C30] leading-tight">
            {title}
          </h2>
          <p className="mt-2.5 text-[15px] text-[#4E5970] leading-relaxed">
            {description}
          </p>
        </div>

        <Link
          to={to}
          className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}

interface DarkPacketCtaProps {
  title: string;
  description: string;
}

export function DarkPacketCta({ title, description }: DarkPacketCtaProps) {
  return (
    <section className="bg-[#1D2742] text-white">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-white leading-tight">
            {title}
          </h2>
          <p className="mt-2.5 text-[15px] text-[#C5CEE0] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={downloadOwnerPacket}
            className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Download the Owner Packet
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/25 hover:border-white/50 text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
