import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCTS } from '../data/products';
import { TESTIMONIALS } from '../data/editorial';
import { Product } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [signupEmail, setSignupEmail] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  const handleEarlyAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupEmail.trim() || !signupEmail.includes('@')) return;
    setSignupSuccess(true);
    setSignupEmail('');
  };

  return (
    <div>
      {/* 1. Editorial Hero */}
      <section className="relative min-h-[76vh] lg:min-h-[84vh] flex items-end bg-[#1C1B19] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero-socal-editorial.jpg"
            alt="Three models wearing SOLEN heavyweight ivory, charcoal, and sand apparel on a sunlit Malibu coastal terrace"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl space-y-6 text-[#F7F5F0]">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DDD5C7]">
              {BRAND_CONFIG.location} · Capsule 01
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight">
              Dressed for Quiet Confidence.
            </h1>
            <p className="text-base sm:text-lg text-[#EDE8DF]/90 leading-relaxed max-w-xl">
              Architectural organic cotton essentials crafted in Southern California to
              ground your morning ritual, honor your pace, and remind you of your own
              steady strength.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F7F5F0] text-[#1C1B19] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#DDD5C7] transition-colors min-h-[44px]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/story"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#F7F5F0]/55 text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections + Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-20">
        {/* Featured Collections Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Link
            to="/shop?category=Hoodies+%26+Crewnecks"
            className="group relative aspect-[4/3] overflow-hidden bg-[#EDE8DF] block"
          >
            <SafeImage
              src="/images/collection-courtyard-hoodie.jpg"
              alt="Woman in muted taupe SOLEN fleece hoodie in a sunlit stucco courtyard"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F7F5F0] flex items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#DDD5C7] mb-1.5">
                  Collection 01
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl">
                  The Heavyweight Fleece
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase border-b border-[#F7F5F0]/60 pb-1 whitespace-nowrap shrink-0 group-hover:border-[#F7F5F0]">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?category=Tees"
            className="group relative aspect-[4/3] overflow-hidden bg-[#EDE8DF] block"
          >
            <SafeImage
              src="/images/product-tee-sand.png"
              alt="SOLEN Grounded Heavyweight Tee in warm sand hanging on minimalist studio rack"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F7F5F0] flex items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#DDD5C7] mb-1.5">
                  Collection 02
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl">
                  Daily Grounding Tees
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase border-b border-[#F7F5F0]/60 pb-1 whitespace-nowrap shrink-0 group-hover:border-[#F7F5F0]">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>

        {/* Best Sellers Grid */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1C1B19]/10 pb-5">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
                Core Wardrobe
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
                Most Loved Silhouettes
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1B19] hover:text-[#A8844C] transition-colors whitespace-nowrap"
            >
              <span>View All 8 Pieces</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Editorial Mission, Mental Wellness & Customer Proof */}
      <section className="bg-[#EDE8DF] border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-20">
          {/* Mission Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#DDD5C7]">
              <SafeImage
                src="/images/story-laguna-bluff.jpg"
                alt="Man walking along a sunlit Laguna Beach coastal bluff wearing a coastal slate boxy tee"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
                The Movement · Mental Wellness
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.14] text-[#1C1B19]">
                Clothing as a daily practice in self-respect.
              </h2>
              <div className="space-y-4 text-[15px] text-[#4A453E] leading-relaxed">
                <p>
                  What touches your skin sets the tone for how you carry yourself.
                  Born along the Southern California coast, {BRAND_CONFIG.name} pairs
                  structured 310–480gsm organic fabrics with discreet interior woven
                  affirmations—private anchors stitched only for the person wearing
                  the garment.
                </p>
                <p>
                  We believe personal growth does not require loud slogans. One
                  percent of every capsule directly funds sliding-scale therapy and
                  youth mental wellness workshops across Orange County and Los
                  Angeles.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1C1B19]/15">
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1C1B19] tabular-nums">
                    480gsm
                  </p>
                  <p className="text-xs text-[#6B645B] mt-1">
                    Organic French terry
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1C1B19] tabular-nums">
                    1%
                  </p>
                  <p className="text-xs text-[#6B645B] mt-1">
                    SoCal wellness fund
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1C1B19] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#6B645B] mt-1">
                    Plastic-free parcels
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1B19] border-b border-[#1C1B19] pb-1 hover:text-[#A8844C] hover:border-[#A8844C] transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Adjacent Customer Proof */}
          <div className="space-y-8 pt-6 border-t border-[#1C1B19]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                Worn Across California
              </h3>
              <p className="text-xs text-[#6B645B]">
                Early studio wear-test notes from community members
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-[#F7F5F0] p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#1C1B19]/8"
                >
                  <p className="text-sm text-[#2B2B2B] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="space-y-1 pt-4 border-t border-[#1C1B19]/10">
                    <p className="text-sm font-semibold text-[#1C1B19]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#8C8275]">
                      {item.role} · {item.location}
                    </p>
                    <p className="text-[11px] text-[#A8844C] font-medium pt-0.5">
                      {item.productPurchased}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visual Lookbook & Early-Access Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-16">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
                {BRAND_CONFIG.socialHandle}
              </p>
              <h2 className="font-editorial text-3xl text-[#1C1B19] mt-1">
                From the California Coast
              </h2>
            </div>
            <Link
              to="/brand?tab=social"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1B19] hover:text-[#A8844C] transition-colors"
            >
              <span>Explore Social & Canva Direction</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                src: '/images/product-crewneck-ivory.jpg',
                alt: 'Folded warm ivory crewneck beside ceramic mug on travertine stone',
              },
              {
                src: '/images/product-hoodie-charcoal.jpg',
                alt: 'Washed charcoal heavyweight hoodie on brushed steel rack',
              },
              {
                src: '/images/product-accessories-essentials.jpg',
                alt: 'Organic canvas tote bag, washed cap, and mindfulness journal flatlay',
              },
              {
                src: '/images/collection-courtyard-hoodie.jpg',
                alt: 'Courtyard afternoon portrait in muted taupe fleece',
              },
            ].map((tile, idx) => (
              <Link
                key={idx}
                to="/brand?tab=social"
                className="group aspect-square overflow-hidden bg-[#EDE8DF] block"
              >
                <SafeImage
                  src={tile.src}
                  alt={tile.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Pre-Launch Offer Banner */}
        <div className="bg-[#EDE8DF] border border-[#1C1B19]/10 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8844C] font-semibold">
              Pre-Launch Invitation
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
              Receive 15% off your first Capsule 01 piece.
            </h2>
            <p className="text-sm sm:text-base text-[#575148] max-w-xl">
              Join our early-access list for 48-hour private shopping ahead of the
              public drop, plus our seasonal mental wellness journal notes.
            </p>
          </div>

          <div className="lg:col-span-5">
            {signupSuccess ? (
              <div className="bg-[#F7F5F0] border border-[#4F5E4E]/30 p-5 flex items-start gap-3">
                <Check className="w-5 h-5 text-[#4F5E4E] shrink-0 mt-0.5" />
                <div className="text-sm text-[#1C1B19]">
                  <p className="font-semibold">You are on the Founding List.</p>
                  <p className="text-xs text-[#575148] mt-1">
                    Use demo privilege code{' '}
                    <span className="font-mono font-semibold text-[#1C1B19]">
                      SOLEN15
                    </span>{' '}
                    or visit the{' '}
                    <Link to="/launch" className="underline">
                      Pre-Launch Countdown
                    </Link>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleEarlyAccessSubmit}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="home-early-access" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-early-access"
                  type="email"
                  required
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3.5 text-sm text-[#1C1B19] placeholder:text-[#8C8275] focus:outline-none focus:border-[#1C1B19] min-h-[44px]"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                >
                  Claim Early Access
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
