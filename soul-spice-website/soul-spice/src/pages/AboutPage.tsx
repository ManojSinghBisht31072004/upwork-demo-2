import { Link } from 'react-router-dom';
import { ArrowRight, Flame, HeartHandshake, Leaf, UtensilsCrossed } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';

const VALUES = [
  {
    icon: Flame,
    title: '24-Hour Whole-Spice Marinades',
    description:
      'Every batch of jerk begins with toasted allspice berries, fresh scotch bonnet, scallion, and garden thyme crushed in-house—never jarred shortcuts.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Cast-Iron Southern Craft',
    description:
      'Our fried chicken is brined 18 hours in seasoned buttermilk and our five-cheese macaroni is baked bubbling in cast iron before every service.',
  },
  {
    icon: Leaf,
    title: 'Local Produce, Island Roots',
    description:
      'We partner with regional Hudson Valley farms for collards, sweet corn, and herbs alongside imported Caribbean pimento wood and scotch bonnets.',
  },
  {
    icon: HeartHandshake,
    title: 'A Pop-Up Built Around Community',
    description:
      'Born at weekend block gatherings, Soul & Spice turns street corners, waterfront parks, and courtyards into warm dining tables.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="tropical-dark-surface border-b border-[#FFF2D8]/10 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#FFC928]">OUR STORY</p>
              <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
                Two Kitchen Traditions, One Shared Table
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#FFF2D8]/85">
                Soul &amp; Spice started with two family kitchens—Saturday afternoon pimento
                smoke drifting across a Kingston yard, and Sunday morning cast-iron skillets
                simmering in Savannah. Our pop-up kitchen brings both worlds onto one vibrant
                plate.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#073B2A] hover:bg-[#FFB800]"
                >
                  <span>Taste the Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFF2D8]/35 px-6 py-3 text-sm font-semibold text-[#FFF2D8] hover:border-[#FFC928] hover:text-[#FFC928]"
                >
                  <span>Meet Us at a Pop-Up</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <SafeImage
                  src="/images/jerk-chicken-rice-peas.png"
                  alt="Plated jerk chicken with coconut rice and peas"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
                />
                <SafeImage
                  src="/images/southern-comfort-feast.png"
                  alt="Southern comfort fried chicken, mac and cheese, and collard greens"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
                />
                <SafeImage
                  src="/images/chef-preparation.jpg"
                  alt="Chef hand-crushing scotch bonnet peppers, pimento berries, thyme, and scallions beside a cast-iron skillet"
                  className="col-span-2 aspect-[16/7] w-full rounded-2xl object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="cream-linen-surface py-14 text-[#073B2A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#A34321]">
              MISSION &amp; VALUES
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#073B2A] sm:text-4xl">
              How We Cook, Serve, and Gather
            </h2>
            <p className="mt-3 text-base text-[#073B2A]/80">
              Whether you catch our silver Airstream at a waterfront market or pre-order
              family platters for Sunday supper, every plate is cooked to order with patience
              and heat.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-3xl border border-[#073B2A]/10 bg-[#FFFDF7] p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073B2A] text-[#FFC928]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#073B2A]">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#073B2A]/80">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
