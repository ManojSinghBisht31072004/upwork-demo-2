import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import { LightConsultationCta } from '../components/ConsultationCtaBand';
import { BELIEF_PILLARS, LEADERSHIP_TEAM } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE_CONFIG } from '../utils/config';

export function AboutUsPage() {
  useDocumentTitle('About Us');
  const { hash } = useLocation();
  const [expandedBelief, setExpandedBelief] = useState<string | null>(null);
  const [activeLeaderId, setActiveLeaderId] = useState(LEADERSHIP_TEAM[0].id);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hash.startsWith('#leader-')) {
      const id = hash.replace('#leader-', '');
      const exists = LEADERSHIP_TEAM.find((l) => l.id === id);
      if (exists) {
        setActiveLeaderId(id);
        const el = document.getElementById(`card-${id}`);
        el?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }
  }, [hash]);

  const scrollToLeader = (id: string) => {
    setActiveLeaderId(id);
    const card = document.getElementById(`card-${id}`);
    if (card && scrollerRef.current) {
      scrollerRef.current.scrollTo({
        left: card.offsetLeft - scrollerRef.current.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            About Us
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Owner-minded hotel management, led by people you can reach.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            More than 25 years of hotel, asset management and construction
            leadership across Canada, the United States, the United Kingdom and
            India.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Our story
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Built by operators who have stood in the owner&apos;s shoes.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15.5px] leading-[1.7] text-[#3B465E]">
            <p>
              Popli Management Group, formerly Popli Hospitality, was founded on
              a simple idea: owners deserve a management partner that treats
              their hotel like its own. Our leaders have owned, developed,
              renovated and asset-managed properties themselves, across
              hospitality, multifamily housing and commercial real estate.
            </p>
            <p>
              That experience shapes how we work. We run daily operations with
              the discipline of a large operator, make capital decisions the way
              an owner would, and keep every fee in the open. From turning
              around a hotel in receivership to opening a new brand, we have
              done the work we now do for our clients.
            </p>
            <p className="text-[#4E5970]">
              Headquartered in Calgary, Alberta, our team serves independent and
              branded hotel, multifamily and commercial owners across Western
              Canada with direct executive accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Our Belief */}
      <section className="bg-[#2D385C] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
              Our belief
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.14] text-white">
              Care for people. Protect the asset. Deliver the return.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#CBD4E6]">
              Every property we run stands on three equal sides: the owner, the
              guest and the team. Strengthen one and the others rise. Neglect
              one and all three fall. We never trade one for another. We build
              all three, every day, at every property.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BELIEF_PILLARS.map((pillar) => {
              const isOpen = expandedBelief === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    setExpandedBelief(isOpen ? null : pillar.id)
                  }
                  onMouseEnter={() => setExpandedBelief(pillar.id)}
                  onMouseLeave={() => setExpandedBelief(null)}
                  aria-expanded={isOpen}
                  className="group text-left rounded-xl overflow-hidden border border-white/10 bg-[#253152] hover:border-[#A8C2AE]/60 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A8C2AE]"
                >
                  <div className="aspect-[16/10] bg-[#1D2742] overflow-hidden border-b border-white/8">
                    <img
                      src={pillar.image}
                      alt={`${pillar.title} — ${pillar.subtitle}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 min-h-[158px] flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[20px] font-bold text-white">
                        {pillar.title}
                      </h3>
                      <div className="mt-0.5 text-[13.5px] font-semibold text-[#C8DACB]">
                        {pillar.subtitle}
                      </div>
                      {isOpen && (
                        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#D6DCE9]">
                          {pillar.details}
                        </p>
                      )}
                    </div>
                    {!isOpen && (
                      <div className="mt-4 text-[12px] text-[#9AA8C7]">
                        Hover or tap to learn more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
              Leadership
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.14] text-white">
              Proven leaders in hospitality, commercial real estate and
              construction.
            </h2>
          </div>

          {/* Leader selector controls */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {LEADERSHIP_TEAM.map((leader) => {
                const isSelected = activeLeaderId === leader.id;
                return (
                  <button
                    key={leader.id}
                    type="button"
                    onClick={() => scrollToLeader(leader.id)}
                    className={`px-3.5 py-2 rounded-md text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#2C3A61] text-white border border-[#A8C2AE]/60 font-semibold'
                        : 'bg-[#232F50] text-[#C5CEE0] border border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="font-semibold">{leader.name.split(',')[0]}</span>{' '}
                    <span className="text-[#9AA8C7]">· {leader.shortRole}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-[#9AA8C7]">
              Scroll to meet the team
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Horizontal scrollable leadership detail cards */}
          <div
            ref={scrollerRef}
            className="mt-6 flex gap-6 overflow-x-auto pb-5 popli-scroll snap-x snap-mandatory"
          >
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.id}
                id={`card-${leader.id}`}
                onClick={() => setActiveLeaderId(leader.id)}
                className={`snap-start shrink-0 w-full md:w-[640px] rounded-xl bg-[#253152]/90 border p-6 sm:p-7 transition-colors ${
                  activeLeaderId === leader.id
                    ? 'border-[#A8C2AE]/50'
                    : 'border-white/10'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  <div className="sm:col-span-5">
                    <div className="aspect-[4/5] rounded-lg overflow-hidden bg-[#141C30] border border-white/10">
                      <img
                        src={leader.image}
                        alt={`${leader.name}, ${leader.title}`}
                        className="w-full h-full object-cover object-top grayscale"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3.5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#D6DCE9] hover:text-white"
                    >
                      <span className="w-5 h-5 rounded-xs bg-white text-[#1D2742] flex items-center justify-center">
                        <Linkedin className="w-3.5 h-3.5" />
                      </span>
                      LinkedIn
                    </a>
                  </div>

                  <div className="sm:col-span-7">
                    <h3 className="font-display text-[22px] font-extrabold text-white">
                      {leader.name}
                    </h3>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8C2AE]">
                      {leader.title}
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.68] text-[#D0D8E8]">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              Schedule a meeting with our leadership
            </Link>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/25 hover:border-white/50 text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4" />
              Follow us on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <LightConsultationCta
        title="See what Popli could do for your hotel."
        description="Start with a complimentary risk and benefits assessment with benchmarking. No cost and no obligation."
      />
    </div>
  );
}
