import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { ProductCard } from '@/components/ProductCard';
import { COLLECTIONS } from '@/data/collections';
import { PRODUCTS } from '@/data/products';
import { useLocale } from '@/context/LocaleContext';
import { downloadBrandCatalogue } from '@/utils/pdfGenerator';

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openInquiryModal } = useLocale();
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="pt-36 pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <h1 className="font-serif text-4xl text-[#242421] mb-4">Collection Not Found</h1>
        <Link to="/collections" className="text-xs uppercase tracking-widest underline">
          Return to All Collections
        </Link>
      </div>
    );
  }

  const matchingProducts = PRODUCTS.filter(
    (p) => p.collectionSlug === collection.slug
  );

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Collections', item: `${window.location.origin}/collections` },
      { '@type': 'ListItem', position: 3, name: collection.name, item: `${window.location.origin}/collections/${collection.slug}` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${collection.name} — Architectural Surfaces`}
        description={collection.description}
        structuredData={breadcrumbSchema}
      />

      {/* Collection Hero */}
      <section className="relative pt-32 pb-20 bg-[#242421] text-[#F6F4EF] overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <ArchitecturalImage
            src={collection.heroImage}
            alt={collection.name}
            priority
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#242421] via-[#242421]/65 to-[#242421]/60" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            light
            items={[
              { label: 'Collections', to: '/collections' },
              { label: collection.name },
            ]}
          />
          <div className="max-w-3xl space-y-5 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              {collection.materialCategory} Series
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#F6F4EF] leading-tight">
              {collection.name}
            </h1>
            <p className="font-serif italic text-xl sm:text-2xl text-[#E7E0D5]">
              {collection.subtitle}
            </p>
            <p className="text-base text-[#F6F4EF]/85 leading-relaxed">
              {collection.editorialStory}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openInquiryModal('Sample Request', collection.name)}
                className="px-6 py-3.5 bg-[#F6F4EF] text-[#242421] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#A58B68] hover:text-[#F6F4EF] transition-colors cursor-pointer"
              >
                Request Collection Samples
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadBrandCatalogue(
                    `${collection.name} Dossier`,
                    collection.subtitle
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/35 text-[#F6F4EF] text-xs uppercase tracking-[0.15em] hover:border-[#A58B68] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Dossier PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Specifications & Surface Products */}
      <section className="py-16 lg:py-24 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 mb-14 border-b border-[#E7E0D5]">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-2">
                Available Formats
              </p>
              <p className="font-mono text-sm text-[#242421]">
                {collection.keyFormats.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-2">
                Architectural Applications
              </p>
              <p className="text-sm text-[#242421]/80">
                {collection.applications.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-2">
                Curated Tonal Palette
              </p>
              <div className="flex items-center gap-2">
                {collection.paletteSwatches.map((hex) => (
                  <span
                    key={hex}
                    className="w-7 h-7 border border-[#242421]/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#242421]">
              Surfaces in {collection.name}
            </h2>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#242421]/75 hover:text-[#242421]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Collections</span>
            </Link>
          </div>

          {matchingProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {matchingProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E7E0D5] p-8 text-center">
              <p className="text-sm text-[#242421]/75 mb-4">
                Explore coordinating architectural surfaces across our complete product catalogue.
              </p>
              <Link
                to="/products"
                className="inline-block px-6 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em]"
              >
                Browse Product Catalogue
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
