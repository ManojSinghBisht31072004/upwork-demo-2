import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download, FileText, Mail, PackageCheck, FileSpreadsheet } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';
import { useLocale } from '@/context/LocaleContext';
import { downloadBrandCatalogue, downloadProductDatasheet } from '@/utils/pdfGenerator';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openInquiryModal } = useLocale();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedFinish(product.defaultFinish);
      setSelectedSize(product.defaultSize);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-36 pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <h1 className="font-serif text-4xl text-[#242421] mb-4">Surface Not Found</h1>
        <Link to="/products" className="text-xs uppercase tracking-widest underline">
          Return to Product Catalogue
        </Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      (p.collectionSlug === product.collectionSlug || p.material === product.material)
  ).slice(0, 3);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.shortDescription,
      category: product.category,
      material: product.material,
      color: product.color,
      brand: {
        '@type': 'Brand',
        name: 'AURELIA SURFACES',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${window.location.origin}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: `${window.location.origin}/products/${product.slug}` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={`${product.name} — ${product.collectionName}`}
        description={product.shortDescription}
        ogType="product"
        structuredData={structuredData}
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Products', to: '/products' },
              { label: product.collectionName, to: `/collections/${product.collectionSlug}` },
              { label: product.name },
            ]}
          />

          {/* Main Gallery & Specification Module */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-[4/3] bg-white border border-[#E7E0D5] overflow-hidden">
                <ArchitecturalImage
                  src={product.gallery[activeImage] || product.image}
                  alt={`${product.name} — view ${activeImage + 1}`}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                      activeImage === idx
                        ? 'border-[#A58B68] ring-1 ring-[#A58B68]'
                        : 'border-[#E7E0D5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ArchitecturalImage
                      src={img}
                      alt={`${product.name} angle ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Sticky Specification Column */}
            <div className="lg:col-span-5 space-y-6 bg-white border border-[#E7E0D5] p-6 sm:p-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-2">
                  <Link
                    to={`/collections/${product.collectionSlug}`}
                    className="hover:underline"
                  >
                    {product.collectionName}
                  </Link>{' '}
                  · {product.category}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#242421] mb-3">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base text-[#242421]/80 leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <p className="text-sm text-[#242421]/70 leading-relaxed border-t border-[#E7E0D5] pt-4">
                {product.editorialNote}
              </p>

              {/* Material & Thickness Summary */}
              <div className="grid grid-cols-3 gap-4 border-y border-[#E7E0D5] py-4 text-xs">
                <div>
                  <span className="block text-[#AAA69E] uppercase tracking-wider mb-1">
                    Material
                  </span>
                  <span className="font-medium text-[#242421]">{product.material}</span>
                </div>
                <div>
                  <span className="block text-[#AAA69E] uppercase tracking-wider mb-1">
                    Tone
                  </span>
                  <span className="font-medium text-[#242421]">{product.color}</span>
                </div>
                <div>
                  <span className="block text-[#AAA69E] uppercase tracking-wider mb-1">
                    Thickness
                  </span>
                  <span className="font-mono font-medium text-[#242421] tabular-nums">
                    {product.thickness}
                  </span>
                </div>
              </div>

              {/* Interactive Finish Selector */}
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#242421]/75 mb-2">
                  Select Finish
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.finishes.map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setSelectedFinish(fin)}
                      className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        selectedFinish === fin
                          ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                          : 'bg-[#F6F4EF] text-[#242421] border-[#E7E0D5] hover:border-[#A58B68]'
                      }`}
                    >
                      {fin}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Size Selector */}
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#242421]/75 mb-2">
                  Select Dimensional Format
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 text-xs font-mono border transition-colors tabular-nums cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                          : 'bg-[#F6F4EF] text-[#242421] border-[#E7E0D5] hover:border-[#A58B68]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#242421]/75 mb-1.5">
                  Recommended Applications
                </span>
                <p className="text-sm text-[#242421]/80">
                  {product.applications.join(' · ')}
                </p>
              </div>

              {/* Primary Trade Actions (All 5 Requested Actions) */}
              <div className="pt-3 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openInquiryModal(
                        'Sample Request',
                        `${product.name} (${selectedFinish}, ${selectedSize})`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58B68] transition-colors cursor-pointer"
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>Request a Sample</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openInquiryModal(
                        'Quotation Request',
                        `${product.name} (${selectedFinish}, ${selectedSize})`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#242421] text-[#242421] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#242421] hover:text-[#F6F4EF] transition-colors cursor-pointer"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Request a Quote</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => downloadProductDatasheet(product)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#F6F4EF] border border-[#E7E0D5] text-xs uppercase tracking-[0.12em] text-[#242421] hover:border-[#A58B68] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#A58B68]" />
                    <span>Technical Datasheet</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadBrandCatalogue(
                        `${product.collectionName} Catalogue`,
                        `Featuring ${product.name} and coordinating surfaces`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#F6F4EF] border border-[#E7E0D5] text-xs uppercase tracking-[0.12em] text-[#242421] hover:border-[#A58B68] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#A58B68]" />
                    <span>Product Catalogue</span>
                  </button>
                </div>

                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.14em] text-[#242421]/75 hover:text-[#A58B68] transition-colors border-t border-[#E7E0D5]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Our Architectural Desk</span>
                </Link>
              </div>
            </div>
          </div>

          {/* ISO Technical Specifications Table */}
          <section className="mt-16 lg:mt-24 bg-white border border-[#E7E0D5] p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-2">
                  Laboratory Benchmark Data (Demo Specification)
                </p>
                <h2 className="font-serif text-3xl text-[#242421]">
                  Technical Specifications — {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => downloadProductDatasheet(product)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#242421] underline underline-offset-4 hover:text-[#A58B68] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Specification</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y divide-[#E7E0D5] border-t border-b border-[#E7E0D5]">
              {[
                ['Water Absorption', product.specs.waterAbsorption],
                ['Breaking Strength', product.specs.breakingStrength],
                ['Slip Resistance', product.specs.slipResistance],
                ['Surface Abrasion', product.specs.abrasionResistance],
                ['Frost Resistance', product.specs.frostResistance],
                ['Chemical Resistance', product.specs.chemicalResistance],
                ['Edge Calibration', product.specs.rectifiedEdge],
                ['Shade Variation', product.specs.variationShade],
              ].map(([label, val]) => (
                <div key={label} className="py-4 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#242421]/70">{label}</span>
                  <span className="font-mono text-xs sm:text-sm text-[#242421] text-right tabular-nums">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242421] mb-8">
                Coordinating Architectural Surfaces
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProducts.map((rp) => (
                  <ProductCard key={rp.id} product={rp} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
