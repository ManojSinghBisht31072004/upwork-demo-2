import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Wild Levain Culture',
    body: 'Every dough begins with our ten-year-old liquid sourdough starter fed twice daily on organic whole-grain rye and stone-milled New York wheat—never a single gram of commercial yeast.',
  },
  {
    number: '02.',
    title: 'Regional Stone-Milled Flour',
    body: 'We partner with Hudson Valley and Finger Lakes grain mills for freshly stone-ground wheat, spelt, and rye that retain their aromatic bran oils, minerals, and warm golden hue.',
  },
  {
    number: '03.',
    title: '36 to 48 Hour Cold Proof',
    body: 'After gentle hand coil-folds and shaping into linen-lined bannetons, loaves rest cold for up to two full days. Slow fermentation unlocks complex lactic flavor and natural digestibility.',
  },
  {
    number: '04.',
    title: 'Steam-Injected Hearth Bake',
    body: 'Before sunrise on pickup morning, each boule is scored by hand and baked dark on hearth stone until the crust blisters, sings, and caramelizes into mahogany perfection.',
  },
];

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-20 space-y-20">
      {/* Editorial Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs text-[#7C685A]">Our Story · West Brighton, Staten Island</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2A1E17] leading-[1.08]">
            A microbakery rooted in patience, wild grain, and neighborhood rhythm.
          </h1>
          <p className="text-base text-[#5C473B] leading-relaxed">
            The Modern Fermentalist began with a single jar of bubbly rye starter, a cast-iron
            Dutch oven, and loaves traded over front porches in West Brighton. What started as a
            weekend obsession with regional grains grew into Staten Island’s dedicated naturally
            leavened microbakery.
          </p>
          <p className="text-base text-[#5C473B] leading-relaxed">
            We bake strictly in small, scheduled Bread Drops rather than chasing supermarket volume.
            That lets us hand-mix every batch, honor real fermentation time, and send every loaf
            home to your kitchen table the very morning it leaves the hearth.
          </p>
        </div>
        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-[#2A1E17]/10">
            <SafeImage
              src="/images/hero-bakery.jpg"
              alt="The Modern Fermentalist bakery bench and sourdough loaves"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Artisan Sourdough Process */}
      <section className="border-t border-[#2A1E17]/10 pt-16">
        <div className="max-w-2xl mb-12">
          <p className="text-xs text-[#7C685A]">Craft & Fermentation</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2A1E17] mt-1.5">
            Four ingredients. Two days of quiet work.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="space-y-3">
              <p className="font-serif text-2xl text-[#B45B3E]">{step.number}</p>
              <h3 className="font-serif text-xl text-[#2A1E17]">{step.title}</h3>
              <p className="text-sm text-[#5C473B] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Owner & Ingredients Split */}
      <section className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-2xl p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <SafeImage
            src="/images/country-sourdough.jpg"
            alt="Country sourdough boule"
            aspectClass="aspect-[4/5]"
            className="rounded-xl border border-[#2A1E17]/10"
          />
          <SafeImage
            src="/images/seeded-sourdough.jpg"
            alt="Seeded sourdough crumb"
            aspectClass="aspect-[4/5]"
            className="rounded-xl border border-[#2A1E17]/10 mt-6"
          />
        </div>
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs text-[#7C685A]">Meet the Baker</p>
          <h2 className="font-serif text-3xl text-[#2A1E17]">
            Nora Castellano — Founder & Head Baker
          </h2>
          <p className="text-sm sm:text-base text-[#5C473B] leading-relaxed">
            Born and raised on Staten Island, Nora spent eight years baking overnight shifts in
            Brooklyn and Manhattan bread kitchens before bringing hearth-baked sourdough back to
            her own neighborhood. Her focus is bridging old-world fermentation science with warm,
            approachable hospitality.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#2A1E17]/10 text-sm">
            <div>
              <p className="font-semibold text-[#2A1E17]">Flour</p>
              <p className="text-xs text-[#5C473B] mt-1">
                Organic Hudson Valley stone-milled wheat, spelt, and whole dark rye.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#2A1E17]">Dairy & Oils</p>
              <p className="text-xs text-[#5C473B] mt-1">
                Cultured Vermont butter, pasture-raised eggs, cold-pressed Sicilian olive oil.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#2A1E17]">Zero Shortcuts</p>
              <p className="text-xs text-[#5C473B] mt-1">
                No commercial yeast, no preservatives, no bleached flour—ever.
              </p>
            </div>
          </div>
          <div className="pt-3">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
            >
              Reserve From This Week’s Drop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
