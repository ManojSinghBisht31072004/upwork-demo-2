import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { SafeImage } from '../components/SafeImage';

const PILLARS = [
  {
    index: '01',
    title: 'Tactile Grounding',
    body: 'We start with fabric weight and hand-feel. Heavyweight 310gsm organic jersey and 480gsm French terry provide subtle physical reassurance—like exhaling after a long morning.',
  },
  {
    index: '02',
    title: 'Quiet Confidence',
    body: 'No loud chest graphics or performative slogans. Every garment carries a small woven affirmation tucked inside the collar or cuff—a private reminder meant solely for the wearer.',
  },
  {
    index: '03',
    title: 'Mental Wellness Access',
    body: 'One percent of gross revenue from every seasonal drop supports Southern California community wellness collectives offering sliding-scale therapy and mindfulness education.',
  },
];

export function StoryPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
            Our Story · {BRAND_CONFIG.location}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1B19] leading-[1.08]">
            Empowerment doesn’t have to shout to be heard.
          </h1>
          <p className="text-base sm:text-lg text-[#4A453E] leading-relaxed">
            {BRAND_CONFIG.name} began along the coastal bluffs of Laguna Beach with
            a simple observation: the clothes we reach for at 7:00 a.m. shape how
            steadily we meet the rest of the day.
          </p>
        </div>
      </section>

      {/* Split Editorial Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#EDE8DF] overflow-hidden">
            <SafeImage
              src="/images/story-laguna-bluff.jpg"
              alt="SOLEN coastal editorial along Laguna Beach cliffs at golden hour"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-4">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
              Why we exist
            </h2>
            <div className="space-y-4 text-[15px] text-[#4A453E] leading-relaxed">
              <p>
                Modern wellness culture often swings between two extremes: hyper-loud
                athletic slogans or delicate clothes that feel disconnected from real
                daily life. We wanted a middle path rooted in Southern California
                ease—garments with architectural polish, breathable natural fibers,
                and emotional depth without pretension.
              </p>
              <p>
                Every silhouette is pattern-tested for unhurried movement, from
                early morning walks overlooking the Pacific to focused creative
                sessions in the studio.
              </p>
              <p>
                When you pull on a {BRAND_CONFIG.name} hoodie or tee, the small woven
                line inside the neckline isn’t marketing—it’s a gentle pause before
                stepping out the door.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-[#EDE8DF] border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
              The Movement
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
              Three Commitments Behind Every Stitch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#F7F5F0] p-7 sm:p-8 border border-[#1C1B19]/8 space-y-4"
              >
                <span className="font-mono text-xs text-[#A8844C] tracking-[0.16em]">
                  {pillar.index}.
                </span>
                <h3 className="font-editorial text-2xl text-[#1C1B19]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#575148] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Craftsmanship Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
              Material Integrity
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
              Milled to age with grace.
            </h2>
            <p className="text-[15px] text-[#4A453E] leading-relaxed">
              We partner with family-owned knitting mills and non-toxic mineral dye
              houses across California. Each fabric is enzyme-washed prior to
              cutting so there is virtually zero shrinkage and an immediate, calm
              drape from first wear.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors min-h-[44px]"
              >
                <span>Shop Capsule 01</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/brand"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#1C1B19]/25 text-[#1C1B19] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#1C1B19] transition-colors min-h-[44px]"
              >
                View Brand Identity
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] bg-[#EDE8DF] overflow-hidden">
              <SafeImage
                src="/images/product-crewneck-ivory.jpg"
                alt="Folded organic cotton crewneck in warm ivory"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] bg-[#EDE8DF] overflow-hidden">
              <SafeImage
                src="/images/collection-courtyard-hoodie.jpg"
                alt="SOLEN fleece hoodie worn in sunlit stucco courtyard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
