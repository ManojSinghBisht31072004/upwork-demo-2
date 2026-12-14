import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronDown, Minus, Plus } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductVesselVisual, SafeEditorialImage } from '../components/ProductVesselVisual';
import { ExtractionProcessDiagramSvg } from '../components/BotanicalArtwork';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addItem } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<'one-time' | 'subscription-preview'>('one-time');
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0); // 0 = vessel studio view
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
      setPurchaseMode('one-time');
      setActiveMediaIndex(0);
      setOpenFaqIndex(0);
    }
  }, [product]);

  if (!product) {
    return (
      <main className="bg-[#101B17] text-[#F3EFE5] min-h-[70vh] flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-md">
          <h1 className="font-serif text-4xl mb-3">Formulation Not Found</h1>
          <p className="text-sm text-[#D8CBB6]/75 mb-6">
            The requested Sayan Chaga product could not be located in our archive.
          </p>
          <Link
            to="/shop"
            className="inline-block px-6 py-3 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase"
          >
            Return to Shop
          </Link>
        </div>
      </main>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const displayPrice =
    product.supportsSubscriptionPreview && purchaseMode === 'subscription-preview'
      ? Number((activeVariant.pricePlaceholder * 0.9).toFixed(2))
      : activeVariant.pricePlaceholder;

  const galleryImages = [product.heroImage, ...product.secondaryImages];
  const related = getRelatedProducts(product.slug, 3);

  const handleAddToBag = () => {
    addItem(product, activeVariant, quantity, purchaseMode);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.fullDescription,
    sku: activeVariant.skuPlaceholder,
    brand: {
      '@type': 'Brand',
      name: 'Sayan Chaga',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: displayPrice.toFixed(2),
      availability: 'https://schema.org/InStock',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${window.location.origin}/shop` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${window.location.origin}/product/${product.slug}`,
      },
    ],
  };

  return (
    <main className="bg-[#101B17] text-[#F3EFE5] pb-24 lg:pb-16">
      <SeoHead
        title={`${product.name} | Sayan Chaga`}
        description={product.shortDescription}
        canonicalPath={`/product/${product.slug}`}
        schemas={[productSchema, breadcrumbSchema]}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-10 sm:pt-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: product.category, to: `/shop?category=${encodeURIComponent(product.category)}` },
            { label: product.name },
          ]}
        />

        {/* Contiguous Purchase Module */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-16 border-b border-[#A58B5E]/20">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-[4/3] border border-[#A58B5E]/25 overflow-hidden bg-[#172820]">
              {activeMediaIndex === 0 ? (
                <ProductVesselVisual
                  vesselStyle={product.vesselStyle}
                  productName={product.name}
                  subtitle={product.subtitle}
                  className="w-full h-full"
                />
              ) : (
                <SafeEditorialImage
                  src={galleryImages[activeMediaIndex - 1]}
                  alt={`${product.name} botanical view ${activeMediaIndex}`}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="grid grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setActiveMediaIndex(0)}
                aria-label="View studio vessel image"
                className={`aspect-[4/3] border overflow-hidden transition-colors ${
                  activeMediaIndex === 0 ? 'border-[#A58B5E]' : 'border-[#A58B5E]/20 opacity-70 hover:opacity-100'
                }`}
              >
                <ProductVesselVisual
                  vesselStyle={product.vesselStyle}
                  productName={product.name}
                  className="w-full h-full !p-2"
                />
              </button>

              {galleryImages.slice(0, 3).map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveMediaIndex(i + 1)}
                  aria-label={`View editorial photo ${i + 1}`}
                  className={`aspect-[4/3] border overflow-hidden transition-colors ${
                    activeMediaIndex === i + 1
                      ? 'border-[#A58B5E]'
                      : 'border-[#A58B5E]/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeEditorialImage
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Sticky Purchase Controls */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#172820]/65 border border-[#A58B5E]/25 p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#A58B5E]">
                {product.category} · {activeVariant.skuPlaceholder}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#F3EFE5] mt-2 leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-[#D8CBB6]/80 mt-1">{product.subtitle}</p>
            </div>

            <div className="flex items-baseline justify-between border-y border-[#F3EFE5]/10 py-4">
              <div>
                <span className="font-serif text-3xl tabular-nums text-[#F3EFE5]">
                  ${displayPrice.toFixed(2)}
                </span>
                <span className="block text-[11px] text-[#D8CBB6]/60 mt-0.5">
                  Prototype price placeholder · {activeVariant.weightOrVolume}
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#A58B5E]">Ready to Ship</span>
            </div>

            <p className="text-xs text-[#D8CBB6]/65">{product.reviewPlaceholderNote}</p>

            {/* Variant Selector */}
            <div>
              <span className="block text-xs tracking-[0.14em] uppercase text-[#D8CBB6] mb-2.5">
                Select Format
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`px-3.5 py-2.5 text-left border transition-colors ${
                      activeVariant.id === variant.id
                        ? 'border-[#A58B5E] bg-[#101B17] text-[#F3EFE5]'
                        : 'border-[#A58B5E]/25 text-[#D8CBB6]/80 hover:border-[#A58B5E]/60'
                    }`}
                  >
                    <span className="text-xs font-medium block">{variant.label}</span>
                    <span className="text-[11px] text-[#A58B5E] tabular-nums">
                      ${variant.pricePlaceholder.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Subscription Preview */}
            {product.supportsSubscriptionPreview && (
              <div className="space-y-2">
                <span className="block text-xs tracking-[0.14em] uppercase text-[#D8CBB6]">
                  Purchase Option
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPurchaseMode('one-time')}
                    className={`px-3 py-2.5 text-xs border text-left transition-colors ${
                      purchaseMode === 'one-time'
                        ? 'border-[#A58B5E] bg-[#101B17] text-[#F3EFE5]'
                        : 'border-[#A58B5E]/25 text-[#D8CBB6]/75'
                    }`}
                  >
                    One-time purchase
                  </button>
                  <button
                    type="button"
                    onClick={() => setPurchaseMode('subscription-preview')}
                    className={`px-3 py-2.5 text-xs border text-left transition-colors ${
                      purchaseMode === 'subscription-preview'
                        ? 'border-[#A58B5E] bg-[#101B17] text-[#F3EFE5]'
                        : 'border-[#A58B5E]/25 text-[#D8CBB6]/75'
                    }`}
                  >
                    Replenish preview (-10%)
                  </button>
                </div>
                {purchaseMode === 'subscription-preview' && (
                  <p className="text-[11px] text-[#A58B5E]">
                    {product.subscriptionDiscountLabel} — connects to WooCommerce Subscriptions at launch.
                  </p>
                )}
              </div>
            )}

            {/* Quantity & Add to Bag */}
            <div className="flex items-stretch gap-3 pt-2">
              <div className="inline-flex items-center border border-[#A58B5E]/35 bg-[#101B17]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-3 text-[#D8CBB6] hover:text-[#F3EFE5]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 py-3 text-[#D8CBB6] hover:text-[#F3EFE5]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 py-3.5 px-6 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#D8CBB6] transition-colors inline-flex items-center justify-center gap-2"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Bag
                  </>
                ) : (
                  `Add to Bag — $${(displayPrice * quantity).toFixed(2)}`
                )}
              </button>
            </div>

            <p className="text-xs text-[#D8CBB6]/80 leading-relaxed pt-2">
              {product.fullDescription}
            </p>
          </div>
        </div>

        {/* Ingredients, Preparation & Extraction */}
        <section className="py-16 grid lg:grid-cols-12 gap-12 border-b border-[#A58B5E]/20">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif text-3xl text-[#F3EFE5] mb-4">
                Ingredients &amp; Composition
              </h2>
              <ul className="space-y-2.5 text-sm text-[#D8CBB6]/85 border-t border-[#F3EFE5]/10 pt-4">
                {product.ingredients.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-[#F3EFE5] mb-3">
                Suggested Preparation
              </h2>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed border-t border-[#F3EFE5]/10 pt-4">
                {product.usageInstructions}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif text-3xl text-[#F3EFE5] mb-3">
                Sourcing &amp; Extraction Craft
              </h2>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
                {product.sourcingAndExtraction}
              </p>
            </div>
            <ExtractionProcessDiagramSvg className="w-full h-auto border border-[#A58B5E]/20" />
          </div>
        </section>

        {/* Product FAQs */}
        {product.faqs.length > 0 && (
          <section className="py-16 border-b border-[#A58B5E]/20 max-w-3xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-2">
              Formulation Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl mb-8">Frequently Asked</h2>
            <div className="divide-y divide-[#F3EFE5]/10 border-y border-[#F3EFE5]/10">
              {product.faqs.map((faq, idx) => {
                const open = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-xl text-[#F3EFE5]">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#A58B5E] shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="pb-5 text-sm text-[#D8CBB6]/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Products */}
        <section className="pt-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl">Companion Formulations</h2>
            <Link
              to="/shop"
              className="text-xs tracking-[0.16em] uppercase text-[#A58B5E] hover:text-[#F3EFE5]"
            >
              View All
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} surface="dark" />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile sticky buy bar (<= 15% mobile height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#101B17]/95 backdrop-blur-md border-t border-[#A58B5E]/30 px-4 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-base text-[#F3EFE5] truncate">{product.name}</p>
          <p className="text-xs text-[#A58B5E] tabular-nums">${displayPrice.toFixed(2)}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="px-5 py-2.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0"
        >
          {justAdded ? 'Added' : 'Add to Bag'}
        </button>
      </div>
    </main>
  );
};
