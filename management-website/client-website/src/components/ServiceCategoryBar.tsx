import { Link, useLocation } from 'react-router-dom';
import { Building2, GraduationCap, Hotel } from 'lucide-react';

const CATEGORIES = [
  {
    to: '/owner-services/hotels',
    title: 'Hotel Management',
    subtitle: 'Branded and independent hotels',
    icon: Hotel,
  },
  {
    to: '/owner-services/commercial',
    title: 'Commercial Real Estate & Multifamily',
    subtitle: 'Office, retail, industrial and rental communities',
    icon: Building2,
  },
  {
    to: '/owner-services/student-housing',
    title: 'Student Housing',
    subtitle: 'Purpose-built and converted student residences',
    icon: GraduationCap,
  },
];

export function ServiceCategoryBar() {
  const { pathname } = useLocation();

  return (
    <section
      aria-label="Property management sectors"
      className="bg-[#F4F5F7] border-b border-[#E3E6EC]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = pathname === category.to;
            return (
              <Link
                key={category.to}
                to={category.to}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3.5 rounded-xl px-4 py-3.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5CC4] ${
                  isActive
                    ? 'bg-white border border-[#1D2742]/45 shadow-sm'
                    : 'bg-transparent border border-transparent hover:bg-white/70 hover:border-[#D5DBE5]'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#1D2742] text-white'
                      : 'bg-[#E5E8EE] text-[#4C5870]'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-bold text-[#141C30] leading-snug">
                    {category.title}
                  </span>
                  <span className="block text-[12px] text-[#5B657A] leading-snug mt-0.5">
                    {category.subtitle}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
