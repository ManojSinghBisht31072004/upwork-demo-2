import { Link } from 'react-router-dom';
import { APP_CONFIG } from '@/config';
import { useBakery } from '@/context/BakeryContext';

export function Footer() {
  const { siteContent, settings } = useBakery();

  return (
    <footer className="bg-[#2A1E17] text-[#FAF7F2] mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF7F2]/12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.svg"
                alt="The Modern Fermentalist emblem"
                className="w-8 h-8 rounded-md"
              />
              <span className="font-serif text-xl tracking-tight text-[#FAF7F2]">
                {settings.bakeryName}
              </span>
            </div>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-sm">
              Small-batch naturally leavened sourdough microbakery in West Brighton, Staten Island.
              Stone-milled New York grains, wild levain, and patient fermentation.
            </p>
            <p className="text-xs text-[#FAF7F2]/60 leading-relaxed">
              {siteContent.pickupHours}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#E8DEC9]/70">
              Bakery
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link to="/bread-drops" className="hover:text-[#FAF7F2] transition-colors">
                  Bread Drops
                </Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-[#FAF7F2] transition-colors">
                  Order Online
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#FAF7F2] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/seasonal" className="hover:text-[#FAF7F2] transition-colors">
                  Seasonal Menu
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#E8DEC9]/70">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link to="/about" className="hover:text-[#FAF7F2] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#FAF7F2] transition-colors">
                  Events & Pop-Ups
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#FAF7F2] transition-colors">
                  FAQs & Care
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Contact & Pickup
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#E8DEC9]/70">
              Pickup & Connect
            </h3>
            <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">
              {APP_CONFIG.neighborhood}
            </p>
            <p className="text-sm text-[#FAF7F2]/75">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hover:text-[#FAF7F2] underline underline-offset-4"
              >
                {settings.contactEmail}
              </a>
            </p>
            <p className="text-sm text-[#FAF7F2]/75">{settings.contactPhone}</p>
            <div className="pt-2 flex items-center gap-4 text-xs text-[#E8DEC9]/75">
              <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                Instagram {APP_CONFIG.instagramHandle}
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
          <p>
            © {new Date().getFullYear()} {settings.bakeryName}. Handcrafted in Staten Island, NY.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/faqs" className="hover:text-[#FAF7F2] transition-colors">
              Cancellation Policy
            </Link>
            <Link to="/admin" className="hover:text-[#FAF7F2] transition-colors">
              Baker Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
