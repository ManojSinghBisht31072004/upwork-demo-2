import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChefHat,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Star,
  Truck,
} from 'lucide-react';
import { DishCard } from '@/components/DishCard';
import { SafeImage } from '@/components/SafeImage';
import { UPCOMING_EVENTS } from '@/data/events';
import { MENU_ITEMS } from '@/data/menu';
import { TESTIMONIALS } from '@/data/testimonials';

const HIGHLIGHTS = [
  {
    icon: ChefHat,
    title: 'Authentic Recipes',
    subtitle: 'with Passion',
  },
  {
    icon: Leaf,
    title: 'Fresh & Local',
    subtitle: 'Ingredients',
  },
  {
    icon: Truck,
    title: 'Pop-Up Events',
    subtitle: 'Across the City',
  },
  {
    icon: Heart,
    title: 'A Taste of the Caribbean',
    subtitle: 'in Every Bite',
  },
];

export function HomePage() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);
  const nextEvent = UPCOMING_EVENTS[0];
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#042419]">
        {/* Background Atmospheric Photography */}
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero-jerk-sunset.png"
            alt="Smoky grilled jerk chicken and tropical palm trees at sunset"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#042419] via-[#042419]/90 to-[#073B2A]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#042419] via-transparent to-[#042419]/60"
          />
        </div>

        {/* Subtle Botanical Palm Accent SVG (Left edge, matching reference) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 340"
          className="pointer-events-none absolute -left-8 top-6 hidden h-72 w-48 text-[#0F5C42]/55 lg:block"
          fill="currentColor"
        >
          <path d="M10 180C60 120 130 95 200 110C140 130 85 160 20 205Z" />
          <path d="M8 145C55 75 115 45 180 55C125 80 75 115 15 170Z" />
          <path d="M12 215C70 175 135 165 205 185C145 190 85 210 22 245Z" />
          <path d="M14 250C65 225 125 225 180 250C125 245 75 260 24 285Z" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6">
              <h1 className="text-balance leading-[1.06]">
                <span className="block font-display text-4xl text-[#FFC928] sm:text-5xl lg:text-[3.5rem]">
                  Southern Soul.
                </span>
                <span className="mt-1 block font-display text-4xl text-white sm:text-5xl lg:text-[3.85rem]">
                  Caribbean Flavour.
                </span>
              </h1>

              {/* Hand-drawn Golden Brush Accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 18"
                className="mt-2 h-4 w-72 max-w-full text-[#FFC928]"
                fill="none"
              >
                <path
                  d="M4 12C95 4 240 3 356 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFF2D8]/90 sm:text-lg">
                Bold spices. Fresh ingredients. Unforgettable taste. Experience the best of
                Southern comfort and Caribbean fire at our pop-up events across the city.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-7 py-3.5 text-sm font-bold text-[#073B2A] shadow-xl transition-all duration-150 hover:bg-[#FFB800] active:scale-[0.98] whitespace-nowrap"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFF2D8]/45 bg-[#042419]/65 px-6 py-3.5 text-sm font-semibold text-[#FFF2D8] backdrop-blur-xs transition-colors hover:border-[#FFC928] hover:text-[#FFC928] whitespace-nowrap"
                >
                  <Calendar className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
                  <span>Find Our Next Pop-Up</span>
                </Link>
              </div>
            </div>

            {/* Hero Dish Showcase Column */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#FFC928]/25 via-[#C85A32]/15 to-transparent blur-2xl"
                />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-[#FFF2D8]/20 bg-[#052E20] shadow-2xl">
                  <SafeImage
                    src="/images/jerk-chicken-rice-peas.png"
                    alt="Charred Jamaican jerk chicken with coconut rice and peas, fresh lime, thyme, and scotch bonnet"
                    className="aspect-[16/11] w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#042419]/90 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FFF2D8]">
                    <span className="font-semibold text-[#FFC928]">
                      Signature Plate · Smoky Jerk Chicken &amp; Rice and Peas
                    </span>
                    <span className="text-[#FFF2D8]/80">Pimento Wood Grilled Fresh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREAM LINEN SECTION: TRUST STRIP + 3 FEATURED PROMO CARDS */}
      <section className="cream-linen-surface relative overflow-hidden text-[#073B2A]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          {/* 4-Column Highlights Strip */}
          <div className="grid grid-cols-2 gap-6 border-b border-[#073B2A]/12 pb-8 lg:grid-cols-4 lg:gap-0">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-3.5 lg:justify-center lg:px-6 ${
                    idx < HIGHLIGHTS.length - 1 ? 'lg:border-r lg:border-[#073B2A]/15' : ''
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073B2A]/8 text-[#C85A32]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[#073B2A]">{item.title}</p>
                    <p className="text-xs font-medium text-[#073B2A]/75 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Card Showcase Row (Matching Reference Layout) */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {/* Card 1: Our Menu (Dark Green) */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#073B2A] text-[#FFF2D8] shadow-xl sm:flex-row lg:flex-col xl:flex-row">
              <div className="h-48 w-full shrink-0 sm:h-auto sm:w-44 lg:h-48 lg:w-full xl:h-auto xl:w-44">
                <SafeImage
                  src="/images/caribbean-shrimp.jpg"
                  alt="Charred Caribbean coconut-garlic shrimp bowl with herb rice and fresh mango"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-3xl text-white">Our Menu</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FFF2D8]/85">
                    A delicious blend of Southern comfort and Caribbean spice.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-5 py-2.5 text-xs font-bold text-[#073B2A] shadow-sm transition-colors hover:bg-[#FFB800] whitespace-nowrap"
                  >
                    <span>View Menu</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Card 2: Upcoming Events (Warm Cream / Sand) */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#073B2A]/12 bg-[#F7E3BA] text-[#073B2A] shadow-xl sm:flex-row lg:flex-col xl:flex-row">
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-3xl text-[#073B2A]">Upcoming Events</h2>
                  <div className="mt-3 space-y-2 text-xs font-medium text-[#073B2A]/90">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#073B2A] shrink-0" aria-hidden="true" />
                      <span>
                        {nextEvent.dateLabel} · {nextEvent.timeLabel}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#C85A32] shrink-0" aria-hidden="true" />
                      <span>{nextEvent.location}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-5 py-2.5 text-xs font-bold text-[#073B2A] shadow-sm transition-colors hover:bg-[#FFB800] whitespace-nowrap"
                  >
                    <span>See All Events</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="h-48 w-full shrink-0 sm:h-auto sm:w-44 lg:h-48 lg:w-full xl:h-auto xl:w-44">
                <SafeImage
                  src={nextEvent.image}
                  alt={nextEvent.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </article>

            {/* Card 3: Order Online (Dark Green) */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#073B2A] text-[#FFF2D8] shadow-xl sm:flex-row lg:flex-col xl:flex-row">
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-3xl text-white">Order Online</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FFF2D8]/85">
                    Enjoy your favourite dishes from anywhere. Skip the queue at pickup.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to="/order"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-5 py-2.5 text-xs font-bold text-[#073B2A] shadow-sm transition-colors hover:bg-[#FFB800] whitespace-nowrap"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="h-48 w-full shrink-0 sm:h-auto sm:w-44 lg:h-48 lg:w-full xl:h-auto xl:w-44">
                <SafeImage
                  src="/images/tropical-drinks.png"
                  alt="Chilled tropical mango, passionfruit, guava, and limeade coolers"
                  className="h-full w-full object-cover"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. FEATURED MENU COLLECTION (ON CREAM LINEN) */}
      <section className="cream-linen-surface border-t border-[#073B2A]/10 py-14 text-[#073B2A] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#A34321]">
                POP-UP FAVOURITES
              </p>
              <h2 className="mt-1 font-display text-3xl text-[#073B2A] sm:text-4xl">
                Fresh Off the Grill &amp; Skillet
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#073B2A] underline decoration-[#FFC928] decoration-2 underline-offset-4 hover:text-[#A34321] whitespace-nowrap"
            >
              <span>Explore Full Menu ({MENU_ITEMS.length} Dishes)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} tone="cream" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS & NEWSLETTER SECTION (DEEP TROPICAL GREEN) */}
      <section className="tropical-dark-surface border-t border-[#FFF2D8]/10 py-14 text-[#FFF2D8] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Half: What Our Customers Say */}
            <div className="lg:col-span-6 lg:border-r lg:border-[#FFF2D8]/15 lg:pr-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <SafeImage
                  src={activeTestimonial.avatar}
                  alt={`${activeTestimonial.author} portrait`}
                  className="h-24 w-24 shrink-0 rounded-full border-2 border-[#FFC928]/60 object-cover shadow-lg"
                />
                <div>
                  <h2 className="font-display text-3xl text-white">
                    What Our Customers Say
                  </h2>
                  <p className="mt-2.5 text-base italic leading-relaxed text-[#FFF2D8]/90">
                    “{activeTestimonial.quote}”
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-[#FFF2D8]">
                      — {activeTestimonial.author}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-[#FFC928]"
                      aria-label={`${activeTestimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs text-[#FFF2D8]/60">
                    {activeTestimonial.context} (Demo review content)
                  </p>
                </div>
              </div>

              {/* Switch Demo Review Buttons */}
              <div className="mt-5 flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(idx)}
                    aria-label={`View review from ${item.author}`}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      idx === activeTestimonialIdx
                        ? 'bg-[#FFC928] text-[#073B2A] font-bold'
                        : 'bg-[#FFF2D8]/10 text-[#FFF2D8]/75 hover:bg-[#FFF2D8]/20'
                    }`}
                  >
                    {item.author}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Half: Stay in the Loop Newsletter */}
            <div className="lg:col-span-6 lg:pl-4">
              <div className="flex items-center gap-2.5">
                <Mail className="h-6 w-6 text-[#FFC928]" aria-hidden="true" />
                <h2 className="font-display text-3xl text-[#FFC928]">Stay in the Loop</h2>
              </div>
              <p className="mt-2 text-sm text-[#FFF2D8]/85 sm:text-base">
                Get updates on new seasonal menus, weekend pop-up drops, and special offers.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Your email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 rounded-full border border-[#FFF2D8]/20 bg-white px-5 py-3 text-sm text-[#073B2A] placeholder:text-[#073B2A]/50 focus:border-[#FFC928] focus:outline-none focus:ring-2 focus:ring-[#FFC928]/40"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#FFC928] px-7 py-3 text-sm font-bold text-[#073B2A] shadow-md transition-colors hover:bg-[#FFB800] whitespace-nowrap shrink-0"
                  >
                    Subscribe
                  </button>
                </div>

                {newsletterError && (
                  <p role="alert" className="mt-2.5 text-xs font-medium text-[#FFC928]">
                    {newsletterError}
                  </p>
                )}

                {newsletterSuccess && (
                  <p
                    role="status"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#FFC928]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      You’re on the list! Demo confirmation only — no real emails are sent.
                    </span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
