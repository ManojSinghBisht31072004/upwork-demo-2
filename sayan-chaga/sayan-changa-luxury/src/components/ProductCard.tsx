import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductVesselVisual } from './ProductVesselVisual';

interface ProductCardProps {
  product: Product;
  surface?: 'dark' | 'light' | 'editorial';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, surface = 'dark' }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const defaultVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, defaultVariant, 1, 'one-time');
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  if (surface === 'editorial') {
    return (
      <article className="group flex flex-col justify-between text-center px-4 py-2 transition-transform duration-200 hover:-translate-y-0.5">
        <div>
          <Link to={`/product/${product.slug}`} className="block aspect-[4/3] overflow-hidden">
            <ProductVesselVisual
              vesselStyle={product.vesselStyle}
              productName={product.name}
              subtitle={product.subtitle}
              tone="light"
              className="w-full h-full"
            />
          </Link>

          <div className="pt-3 pb-4">
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#7B8063]">
              {product.category} · {defaultVariant.label}
            </p>
            <Link to={`/product/${product.slug}`} className="block mt-1.5">
              <h3 className="font-serif text-2xl text-[#172820] leading-snug group-hover:text-[#A58B5E] transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="mt-2 text-xs text-[#292722]/75 leading-relaxed line-clamp-2 max-w-[26ch] mx-auto">
              {product.shortDescription}
            </p>
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <div>
            <span className="text-base font-medium tabular-nums text-[#172820]">
              ${defaultVariant.pricePlaceholder.toFixed(2)}
            </span>
            <span className="block text-[10px] text-[#292722]/50 mt-0.5">
              Price &amp; review placeholder
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`w-full max-w-[175px] mx-auto py-2.5 px-5 text-xs tracking-[0.14em] uppercase font-medium transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 border ${
              added
                ? 'bg-[#172820] text-[#F3EFE5] border-[#172820]'
                : 'border-[#172820]/35 text-[#172820] bg-white/60 hover:bg-[#172820] hover:text-[#F3EFE5]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              'Add to Bag'
            )}
          </button>
        </div>
      </article>
    );
  }

  const isDark = surface === 'dark';

  return (
    <article
      className={`group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
        isDark
          ? 'bg-[#172820]/70 border border-[#A58B5E]/20'
          : 'bg-[#FAF7F0] border border-[#292722]/15'
      }`}
    >
      <div>
        <Link to={`/product/${product.slug}`} className="block aspect-[4/3] overflow-hidden">
          <ProductVesselVisual
            vesselStyle={product.vesselStyle}
            productName={product.name}
            subtitle={product.subtitle}
            tone={isDark ? 'dark' : 'light'}
            className="w-full h-full"
          />
        </Link>

        <div className="p-6">
          <p
            className={`text-[11px] tracking-[0.16em] uppercase ${
              isDark ? 'text-[#A58B5E]' : 'text-[#7B8063]'
            }`}
          >
            {product.category} · {defaultVariant.label}
          </p>

          <Link to={`/product/${product.slug}`} className="block mt-2">
            <h3
              className={`font-serif text-2xl leading-snug transition-colors ${
                isDark
                  ? 'text-[#F3EFE5] group-hover:text-[#A58B5E]'
                  : 'text-[#172820] group-hover:text-[#A58B5E]'
              }`}
            >
              {product.name}
            </h3>
          </Link>

          <p
            className={`mt-2.5 text-sm leading-relaxed line-clamp-2 ${
              isDark ? 'text-[#D8CBB6]/80' : 'text-[#292722]/75'
            }`}
          >
            {product.shortDescription}
          </p>

          <p
            className={`mt-3 text-[11px] ${
              isDark ? 'text-[#D8CBB6]/55' : 'text-[#292722]/55'
            }`}
          >
            {product.reviewPlaceholderNote}
          </p>
        </div>
      </div>

      <div
        className={`px-6 pb-6 pt-4 border-t flex items-center justify-between gap-4 ${
          isDark ? 'border-[#F3EFE5]/10' : 'border-[#292722]/10'
        }`}
      >
        <div>
          <span
            className={`text-base font-medium tabular-nums ${
              isDark ? 'text-[#F3EFE5]' : 'text-[#172820]'
            }`}
          >
            ${defaultVariant.pricePlaceholder.toFixed(2)}
          </span>
          <span
            className={`block text-[10px] tracking-[0.1em] uppercase ${
              isDark ? 'text-[#D8CBB6]/50' : 'text-[#292722]/50'
            }`}
          >
            Price placeholder
          </span>
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className={`px-4 py-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E] ${
            added
              ? 'bg-[#A58B5E] text-[#101B17]'
              : isDark
              ? 'border border-[#A58B5E]/50 text-[#F3EFE5] hover:bg-[#A58B5E] hover:text-[#101B17]'
              : 'border border-[#172820]/40 text-[#172820] hover:bg-[#172820] hover:text-[#F3EFE5]'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
};
