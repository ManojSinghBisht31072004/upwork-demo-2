import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

export function InfoPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [hash]);

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
          Information & villkor
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#242724] tracking-tight">
          Om {SITE_CONFIG.brandName}
        </h1>
        <p className="text-base text-[#242724]/75 leading-relaxed">
          {SITE_CONFIG.demoNote}
        </p>
      </div>

      <section id="om-oss" className="scroll-mt-24 pt-8 border-t border-[#242724]/12 space-y-3">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
          Om oss
        </h2>
        <p className="text-sm sm:text-base text-[#242724]/80 leading-relaxed">
          ResaNord är utvecklad för svenska resenärer som vill jämföra paketresor, hotellstandard och totalpriser mellan etablerade researrangörer utan brus eller dolda påslag.
        </p>
      </section>

      <section id="kontakt" className="scroll-mt-24 pt-8 border-t border-[#242724]/12 space-y-3">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
          Kontakt
        </h2>
        <p className="text-sm sm:text-base text-[#242724]/80 leading-relaxed">
          För redaktionella frågor eller synpunkter på jämförelsetjänsten når du oss via e-post på{' '}
          <span className="font-semibold text-[#183D32]">{SITE_CONFIG.contactEmail}</span>.
        </p>
      </section>

      <section id="affiliate" className="scroll-mt-24 pt-8 border-t border-[#242724]/12 space-y-3">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
          Information om affiliatelänkar och prisjämförelse
        </h2>
        <p className="text-sm sm:text-base text-[#242724]/80 leading-relaxed">
          ResaNord är en oberoende jämförelseplattform och säljer inga resor direkt. När du klickar på ”Se pris och boka” skickas du vidare till den valda researrangören. Vid genomförd bokning kan ResaNord erhålla en förmedlingsersättning från arrangören — utan extra kostnad för dig som resenär.
        </p>
      </section>

      <section id="integritet" className="scroll-mt-24 pt-8 border-t border-[#242724]/12 space-y-3">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
          Integritetspolicy
        </h2>
        <p className="text-sm sm:text-base text-[#242724]/80 leading-relaxed">
          I denna prototyp lagras endast dina sparade favoritresor och din valda avreseflygplats lokalt i din webbläsare (localStorage). Inga personuppgifter skickas till extern server.
        </p>
      </section>

      <section id="villkor" className="scroll-mt-24 pt-8 border-t border-[#242724]/12 space-y-3">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
          Användarvillkor
        </h2>
        <p className="text-sm sm:text-base text-[#242724]/80 leading-relaxed">
          Samtliga priser, flygtider och hotelluppgifter i denna prototyp är exempeldata för visningsändamål. Slutgiltigt pris och resevillkor fastställs alltid hos respektive researrangör vid bokningstillfället.
        </p>
      </section>

      <div className="pt-4">
        <Link
          to="/resor?destination=kreta"
          className="inline-flex items-center px-5 py-2.5 bg-[#183D32] text-[#F8F7F3] text-sm font-semibold rounded-md"
        >
          Tillbaka till resejämförelsen
        </Link>
      </div>
    </div>
  );
}
