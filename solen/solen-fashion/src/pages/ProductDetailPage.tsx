import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { SizeGuideModal } from '../components/SizeGuideModal';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const { addToCart } = useCart();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'care' | 'fit' | null>(
    'fabric'
  );

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedImage(product.colors[0]?.image ?? product.gallery[0]);
    setSelectedSize(
      product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0]
    );
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const allGalleryImages = Array.from(
    new Set([activeColor.image, ...product.gallery])
  );

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleColorSelect = (idx: number) => {
    setSelectedColorIdx(idx);
    setSelectedImage(product.colors[idx].image);
  };

  const handleAddToCart = () => {
    addToCart({
      product,
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      image: activeColor.image,
      size: selectedSize,
      quantity,
    });
  };

  return (
    <div className="pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#8C8275] flex items-center gap-2">
          <Link to="/" className="hover:text-[#1C1B19]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="hover:text-[#1C1B19]">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1C1B19] truncate">{product.name}</span>
        </nav>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Image Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/5] w-full bg-[#EDE8DF] overflow-hidden">
              <SafeImage
                src={selectedImage}
                alt={`${product.name} in ${activeColor.name}`}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {allGalleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {allGalleryImages.map((imgUrl, index) => {
                  const isActive = selectedImage === imgUrl;
                  return (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      aria-label={`View gallery image ${index + 1}`}
                      className={`aspect-square overflow-hidden bg-[#EDE8DF] border-2 transition-opacity cursor-pointer ${
                        isActive
                          ? 'border-[#1C1B19] opacity-100'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7">
            <div className="space-y-3 border-b border-[#1C1B19]/10 pb-6">
              <div className="flex items-center gap-2 text-xs text-[#8C8275]">
                <span>{product.category}</span>
                {product.tag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A8844C] font-medium">{product.tag}</span>
                  </>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
                  {product.name}
                </h1>
                <span className="text-xl font-semibold text-[#1C1B19] tabular-nums shrink-0">
                  ${product.price}
                </span>
              </div>

              <p className="text-xs tracking-[0.06em] uppercase text-[#6B645B]">
                {product.subtitle}
              </p>
            </div>

            <p className="text-[15px] text-[#3B3732] leading-relaxed">
              {product.description}
            </p>

            {/* Discreet Interior Affirmation Callout */}
            <div className="bg-[#EDE8DF] px-4 py-3 text-xs text-[#2B2B2B] border border-[#1C1B19]/10">
              {product.affirmationNote}
            </div>

            {/* Color Selector */}
            <div className="space-y-2.5">
              <p className="text-xs text-[#6B645B]">
                Color: <strong className="text-[#1C1B19]">{activeColor.name}</strong>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => handleColorSelect(idx)}
                    aria-label={color.name}
                    aria-pressed={idx === selectedColorIdx}
                    className={`w-7 h-7 rounded-full border cursor-pointer transition-transform ${
                      idx === selectedColorIdx
                        ? 'ring-2 ring-offset-2 ring-[#1C1B19] ring-offset-[#F7F5F0] border-black/20'
                        : 'border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#6B645B]">
                  Size: <strong className="text-[#1C1B19]">{selectedSize}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1B19] underline underline-offset-4 hover:text-[#A8844C] cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer min-h-[44px] ${
                        isSelected
                          ? 'bg-[#1C1B19] text-[#F7F5F0] border-[#1C1B19]'
                          : 'bg-transparent text-[#1C1B19] border-[#1C1B19]/20 hover:border-[#1C1B19]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Add to Bag */}
            <div className="flex items-stretch gap-3 pt-1">
              <div className="inline-flex items-center border border-[#1C1B19]/20 bg-[#F7F5F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[#EDE8DF] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[#EDE8DF] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer min-h-[48px]"
              >
                Add to Bag — <span className="tabular-nums">${product.price * quantity}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6B645B]">
              <ShieldCheck className="w-4 h-4 text-[#4F5E4E] shrink-0" aria-hidden="true" />
              <span>
                Complimentary US shipping over $150 · 30-day complimentary size
                exchanges
              </span>
            </div>

            {/* Product Details Accordions */}
            <div className="border-t border-[#1C1B19]/15 divide-y divide-[#1C1B19]/15 pt-2">
              {[
                {
                  id: 'fabric' as const,
                  title: 'Material & Craftsmanship',
                  content: product.fabricDetails,
                },
                {
                  id: 'care' as const,
                  title: 'Garment Care',
                  content: product.careInstructions,
                },
                {
                  id: 'fit' as const,
                  title: 'Fit & Sizing Notes',
                  content: product.fitNotes,
                },
              ].map((section) => {
                const isOpen = openAccordion === section.id;
                return (
                  <div key={section.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : section.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-left text-xs font-semibold tracking-[0.12em] uppercase text-[#1C1B19] cursor-pointer"
                    >
                      <span>{section.title}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#8C8275]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#8C8275]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-[#575148] leading-relaxed">
                        {section.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="pt-12 border-t border-[#1C1B19]/10 space-y-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
              Pair It With
            </h2>
            <Link
              to="/shop"
              className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1C1B19] hover:text-[#A8844C]"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Compact Sticky Mobile Buy Bar (<= 15% viewport height) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#1C1B19]/15 px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#1C1B19] truncate">
            {product.name}
          </p>
          <p className="text-xs text-[#6B645B] tabular-nums">
            ${product.price} · {selectedSize}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="px-5 py-2.5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
        >
          Add to Bag
        </button>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
