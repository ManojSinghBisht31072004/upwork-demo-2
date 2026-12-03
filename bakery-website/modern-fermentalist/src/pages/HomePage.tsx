import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { SafeImage } from '@/components/SafeImage';
import { APP_CONFIG } from '@/config';
import { useBakery } from '@/context/BakeryContext';
import { publicApi } from '@/services/bakeryApi';
import type { Product } from '@/types/bakery';
import {
  formatCurrencyExact,
  formatDateLong,
  formatDateTime,
  getEventStatus,
  getRemainingStock,
} from '@/utils/format';

export function HomePage() {
  const { products, events, siteContent, testimonials, pushToast } = useBakery();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const activeProducts = products.filter((p) => p.isActive);
  const featuredProducts = activeProducts.filter((p) => p.isFeatured).slice(0, 4);
  const seasonalProduct =
    activeProducts.find((p) => p.isSeasonal) ?? activeProducts[activeProducts.length - 1];

  const openEvents = events.filter((e) => getEventStatus(e) === 'Open');
  const upcomingEvents = events.filter((e) => getEventStatus(e) === 'Upcoming');
  const primaryDrop = openEvents[0] ?? upcomingEvents[0] ?? events[0];

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribing(true);
    try {
      const res = await publicApi.subscribeNewsletter(newsletterEmail);
      setNewsletterEmail('');
      pushToast({
        type: 'success',
        title: res.alreadySubscribed ? 'You are already on the drop list' : 'Welcome to the Bread Drop list',
        description: 'We send one thoughtful note whenever a new Staten Island bake opens.',
      });
    } catch (err) {
      pushToast({
        type: 'error',
        title: 'Could not subscribe',
        description: err instanceof Error ? err.message : 'Please check your email address.',
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium tracking-wide text-[#7C685A]">
              Staten Island, New York · Artisan Sourdough Microbakery
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-[#2A1E17]">
              {siteContent.heroTitle}
            </h1>
            <p className="text-base text-[#5C473B] leading-relaxed max-w-xl">
              {siteContent.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                to="/order"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap"
              >
                Shop the Bread Drop
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-lg border border-[#2A1E17]/20 text-[#2A1E17] text-sm font-medium hover:bg-[#EFE7DA] transition-colors whitespace-nowrap"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl overflow-hidden border border-[#2A1E17]/10">
              <SafeImage
                src="/images/hero-bakery.jpg"
                alt="Freshly baked country sourdough loaf on the oak workbench at The Modern Fermentalist"
                aspectClass="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full sm:min-h-[320px]"
              />
            </div>
          </div>
        </div>

        {/* 4-column editorial craft strip below the hero */}
        <div className="mt-12 pt-8 border-t border-[#2A1E17]/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-serif text-xl text-[#2A1E17] tabular-nums">36–48 hrs</p>
            <p className="text-xs text-[#7C685A] mt-1">Cold wild-levain fermentation</p>
          </div>
          <div>
            <p className="font-serif text-xl text-[#2A1E17]">100% Organic</p>
            <p className="text-xs text-[#7C685A] mt-1">Northeast stone-milled grains</p>
          </div>
          <div>
            <p className="font-serif text-xl text-[#2A1E17]">Small-Batch</p>
            <p className="text-xs text-[#7C685A] mt-1">Baked to preorder on hearth stone</p>
          </div>
          <div>
            <p className="font-serif text-xl text-[#2A1E17]">West Brighton</p>
            <p className="text-xs text-[#7C685A] mt-1">Scheduled Staten Island porch pickup</p>
          </div>
        </div>
      </section>

      {/* Active & Upcoming Bread Drops */}
      <section className="bg-[#F3ECE1]/70 border-y border-[#2A1E17]/8 py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-[#7C685A]">Preorder Schedule</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2A1E17] mt-1.5">
                Current & Upcoming Bread Drops
              </h2>
            </div>
            <Link
              to="/bread-drops"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1E17] hover:text-[#B45B3E] transition-colors whitespace-nowrap"
            >
              View all drops
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {(openEvents.length > 0 ? [...openEvents, ...upcomingEvents].slice(0, 2) : events.slice(0, 2)).map(
              (drop) => {
                const status = getEventStatus(drop);
                const totalRemaining = drop.productIds.reduce(
                  (sum, pid) => sum + getRemainingStock(drop, pid),
                  0
                );
                return (
                  <article
                    key={drop.id}
                    className="bg-[#FAF7F2] border border-[#2A1E17]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`font-semibold ${
                            status === 'Open'
                              ? 'text-[#3D6B52]'
                              : status === 'Upcoming'
                                ? 'text-[#B45B3E]'
                                : 'text-[#7C685A]'
                          }`}
                        >
                          {status === 'Open' ? 'Open for Preorder' : status}
                        </span>
                        <span className="text-[#7C685A]" aria-hidden="true">·</span>
                        <span className="text-[#7C685A]">{drop.type}</span>
                        {status === 'Open' && (
                          <>
                            <span className="text-[#7C685A]" aria-hidden="true">·</span>
                            <span className="text-[#5C473B] tabular-nums">
                              {totalRemaining} loaves & bakes left
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl text-[#2A1E17]">{drop.title}</h3>
                      <p className="text-sm text-[#5C473B] leading-relaxed">{drop.subtitle}</p>

                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5C473B]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#B45B3E] shrink-0" strokeWidth={1.6} />
                          <span>Pickup: {formatDateLong(drop.pickupDate)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#B45B3E] shrink-0" strokeWidth={1.6} />
                          <span>Closes: {formatDateTime(drop.closesAt)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#2A1E17]/8 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#7C685A] tabular-nums">
                        {drop.productIds.length} menu items · {drop.pickupSlots.length} pickup slots
                      </span>
                      <Link
                        to={`/order?drop=${drop.id}`}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          status === 'Open'
                            ? 'bg-[#2A1E17] text-[#FAF7F2] hover:bg-[#3F2E24]'
                            : 'border border-[#2A1E17]/20 text-[#2A1E17] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        {status === 'Open' ? 'Order from Drop' : 'Preview Menu'}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* Featured Bakery Products */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs text-[#7C685A]">From the Deck Oven</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2A1E17] mt-1.5">
              Signature Sourdough & Bakes
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1E17] hover:text-[#B45B3E] transition-colors whitespace-nowrap"
          >
            Browse full catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {featuredProducts.map((product) => {
            const stockInPrimary = primaryDrop ? getRemainingStock(primaryDrop, product.id) : 0;
            const primaryOpen = primaryDrop && getEventStatus(primaryDrop) === 'Open';

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full text-left block overflow-hidden"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:[&_img]:scale-[1.03]"
                    />
                  </button>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7C685A]">
                      <span>{product.category}</span>
                      <span className="tabular-nums">{product.fermentationHours}h ferment</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-left block"
                    >
                      <h3 className="font-serif text-lg text-[#2A1E17] group-hover:text-[#B45B3E] transition-colors">
                        {product.name}
                      </h3>
                    </button>
                    <p className="text-xs text-[#5C473B] leading-relaxed line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#2A1E17]/8 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#2A1E17] tabular-nums">
                      {formatCurrencyExact(product.price)}
                    </p>
                    {primaryOpen && (
                      <p
                        className={`text-[11px] tabular-nums ${
                          stockInPrimary === 0
                            ? 'text-[#7C685A]'
                            : stockInPrimary <= 3
                              ? 'text-[#B45B3E]'
                              : 'text-[#3D6B52]'
                        }`}
                      >
                        {stockInPrimary === 0 ? 'Sold out' : `${stockInPrimary} left this drop`}
                      </p>
                    )}
                  </div>
                  <Link
                    to={primaryDrop ? `/order?drop=${primaryDrop.id}` : '/order'}
                    className="px-3.5 py-2 rounded-lg bg-[#F3ECE1] text-[#2A1E17] text-xs font-medium hover:bg-[#2A1E17] hover:text-[#FAF7F2] transition-colors whitespace-nowrap"
                  >
                    Preorder
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Craftsmanship Story & Seasonal Spotlight */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#2A1E17]/10">
              <SafeImage
                src={seasonalProduct ? seasonalProduct.image : '/images/seasonal-special.jpg'}
                alt={seasonalProduct ? seasonalProduct.name : 'Seasonal Special Sourdough'}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs text-[#B45B3E] font-medium">
              Seasonal Offering · Limited Batch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2A1E17] leading-tight">
              {siteContent.bakerNoteTitle}
            </h2>
            <p className="text-base text-[#5C473B] leading-relaxed">
              {siteContent.bakerNoteBody}
            </p>
            {seasonalProduct && (
              <div className="pt-4 border-t border-[#2A1E17]/10 space-y-2">
                <p className="text-sm font-semibold text-[#2A1E17]">
                  Now Baking: {seasonalProduct.name} — {formatCurrencyExact(seasonalProduct.price)}
                </p>
                <p className="text-sm text-[#5C473B] leading-relaxed">
                  {seasonalProduct.shortDescription}
                </p>
              </div>
            )}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/seasonal"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
              >
                Explore Seasonal Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium text-[#5C473B] hover:text-[#2A1E17] underline underline-offset-4"
              >
                Read our fermentation process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Claim-to-Proof Adjacency) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="mb-10">
          <p className="text-xs text-[#7C685A]">Staten Island Neighbors</p>
          <h2 className="font-serif text-3xl text-[#2A1E17] mt-1.5">
            Shared at Kitchen Tables Across the Island
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#2A1E17]/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-sm text-[#2A1E17] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#2A1E17]/8">
                <p className="text-sm font-semibold text-[#2A1E17]">{item.author}</p>
                <p className="text-xs text-[#7C685A] mt-0.5">
                  {item.neighborhood} · {item.favoriteBake}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* From Our Kitchen / Social Strip */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs text-[#7C685A]">Fresh From the Bench</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2A1E17] mt-1">
              Follow Along {APP_CONFIG.instagramHandle}
            </h2>
          </div>
          <Link
            to="/events"
            className="text-sm font-medium text-[#5C473B] hover:text-[#2A1E17] underline underline-offset-4"
          >
            See upcoming pop-ups & workshops
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { src: '/images/country-sourdough.jpg', caption: 'Blistered Country Boule fresh off the stone' },
            { src: '/images/seeded-sourdough.jpg', caption: 'Toasted four-seed soaker batard' },
            { src: '/images/rosemary-focaccia.jpg', caption: '48-hour olive oil rosemary focaccia' },
            { src: '/images/cinnamon-rolls.jpg', caption: 'Saturday morning vanilla bean cinnamon rolls' },
          ].map((shot) => (
            <Link
              key={shot.src}
              to="/products"
              className="group block rounded-xl overflow-hidden border border-[#2A1E17]/10 bg-white"
            >
              <SafeImage
                src={shot.src}
                alt={shot.caption}
                aspectClass="aspect-square"
                className="group-hover:[&_img]:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Location, Pickup Info & Newsletter Signup */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14">
        <div className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs text-[#7C685A]">Location & Weekly Drop Alerts</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2A1E17]">
              Pickup in West Brighton, Staten Island
            </h2>
            <p className="text-sm text-[#5C473B] leading-relaxed">
              {siteContent.pickupSummary}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#2A1E17]">
              <MapPin className="w-4 h-4 text-[#B45B3E] mt-1 shrink-0" />
              <span>{APP_CONFIG.pickupAddress}</span>
            </div>
            <p className="text-xs text-[#7C685A]">{siteContent.pickupHours}</p>

            <form onSubmit={handleNewsletterSubmit} className="pt-4 space-y-2.5 max-w-md">
              <label htmlFor="newsletter-email" className="block text-xs font-medium text-[#2A1E17]">
                Join the Bread Drop alert list
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17] placeholder:text-[#7C685A]"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap disabled:opacity-50"
                >
                  {subscribing ? 'Joining...' : 'Notify Me'}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#2A1E17]/12 bg-[#FAF7F2]">
              <img
                src="/images/staten-island-map.svg"
                alt="Illustrated pickup map of West Brighton, Staten Island, New York"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
