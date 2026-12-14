import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { Product } from '../types/store';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeSize =
    selectedSize && product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0];

  const handleAdd = () => {
    addToCart({
      product,
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      image: activeColor.image,
      size: activeSize,
      quantity: 1,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F7F5F0] text-[#1C1B19] max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#F7F5F0]/90 text-[#1C1B19] flex items-center justify-center hover:bg-[#1C1B19] hover:text-[#F7F5F0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/5] md:aspect-auto bg-[#EDE8DF]">
          <SafeImage
            src={activeColor.image}
            alt={`${product.name} in ${activeColor.name}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs text-[#8C8275]">
              <span>{product.category}</span>
              {product.tag && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#A8844C] font-medium">{product.tag}</span>
                </>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="quick-view-title"
                className="font-editorial text-2xl text-[#1C1B19]"
              >
                {product.name}
              </h2>
              <span className="text-lg font-semibold tabular-nums">
                ${product.price}
              </span>
            </div>

            <p className="text-sm text-[#575148] leading-relaxed">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="pt-2 space-y-2">
              <p className="text-xs text-[#6B645B]">
                Color: <strong className="text-[#1C1B19]">{activeColor.name}</strong>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={color.name}
                    className={`w-6 h-6 rounded-full border cursor-pointer transition-transform ${
                      idx === selectedColorIdx
                        ? 'ring-2 ring-offset-2 ring-[#1C1B19] ring-offset-[#F7F5F0] border-black/20'
                        : 'border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <p className="text-xs text-[#6B645B]">
                Size: <strong className="text-[#1C1B19]">{activeSize}</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === activeSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer min-w-[44px] min-h-[40px] ${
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
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-3.5 px-6 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer min-h-[44px]"
            >
              Add to Bag — ${product.price}
            </button>
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="w-full py-2.5 px-4 border border-[#1C1B19]/20 text-xs font-medium tracking-[0.1em] uppercase text-[#1C1B19] hover:border-[#1C1B19] transition-colors flex items-center justify-center gap-2 min-h-[40px]"
            >
              <span>View Full Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
