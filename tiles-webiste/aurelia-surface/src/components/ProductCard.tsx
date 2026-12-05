import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '@/types';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';

export function ProductCard({ product }: { product: Product }) {
  const secondaryRoomImage = product.gallery[1] || product.image;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block bg-white border border-[#E7E0D5] hover:border-[#A58B68]/70 transition-colors"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E7E0D5]/40">
        <ArchitecturalImage
          src={product.image}
          alt={`${product.name} ${product.material} surface texture`}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {secondaryRoomImage !== product.image && (
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <ArchitecturalImage
              src={secondaryRoomImage}
              alt={`${product.name} architectural interior application`}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 space-y-2.5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#242421]/60 truncate">
          {product.collectionName} · {product.material}
        </p>

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl text-[#242421] group-hover:text-[#A58B68] transition-colors">
            {product.name}
          </h3>
          <ArrowUpRight
            className="w-4 h-4 text-[#AAA69E] group-hover:text-[#A58B68] shrink-0 mt-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.6}
          />
        </div>

        <p className="text-xs text-[#242421]/70 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="pt-3 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#242421]/70 font-mono tabular-nums">
          <span>{product.defaultSize}</span>
          <span>{product.thickness} · {product.defaultFinish}</span>
        </div>
      </div>
    </Link>
  );
}
