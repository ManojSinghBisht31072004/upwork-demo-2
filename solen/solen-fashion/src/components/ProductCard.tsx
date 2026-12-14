import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const currentColor = product.colors[activeColorIdx] ?? product.colors[0];

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDE8DF]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19]"
        >
          <SafeImage
            src={currentColor.image}
            alt={`${product.name} in ${currentColor.name}`}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F7F5F0]/95 backdrop-blur-sm text-[#1C1B19] text-xs font-medium tracking-[0.12em] uppercase opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-200 hover:bg-[#1C1B19] hover:text-[#F7F5F0] cursor-pointer min-h-[40px]"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      <div className="pt-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#8C8275]">
          <span className="truncate">{product.category}</span>
          {product.tag && (
            <span className="text-[#A8844C] font-medium whitespace-nowrap shrink-0">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <Link
            to={`/product/${product.slug}`}
            className="text-[15px] font-semibold text-[#1C1B19] hover:text-[#A8844C] transition-colors leading-snug"
          >
            {product.name}
          </Link>
          <span className="text-[15px] font-medium text-[#1C1B19] tabular-nums shrink-0">
            ${product.price}
          </span>
        </div>

        <p className="text-xs text-[#6B645B] line-clamp-1">{product.subtitle}</p>

        {product.colors.length > 0 && (
          <div className="flex items-center gap-2 pt-1.5">
            {product.colors.map((color, idx) => {
              const isSelected = idx === activeColorIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setActiveColorIdx(idx)}
                  title={color.name}
                  aria-label={`Select ${color.name} colorway`}
                  aria-pressed={isSelected}
                  className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                    isSelected
                      ? 'ring-1 ring-offset-2 ring-[#1C1B19] ring-offset-[#F7F5F0] border-black/20 scale-105'
                      : 'border-black/15 hover:scale-110'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
            <span className="text-[11px] text-[#8C8275] ml-1 truncate">
              {currentColor.name}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
