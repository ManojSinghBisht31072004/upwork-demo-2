import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, ProductCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as 'All' | ProductCategory) || 'All';
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    PRODUCT_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const handleCategoryChange = (category: 'All' | ProductCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const catMatch = selectedCategory === 'All' || product.category === selectedCategory;
      const textMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePlaceholder - b.pricePlaceholder;
      if (sortBy === 'price-desc') return b.pricePlaceholder - a.pricePlaceholder;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main className="bg-[#101B17] text-[#F3EFE5] min-h-screen py-12 sm:py-16">
      <SeoHead
        title="Shop Wild Siberian Chaga — Extracts, Tea & Raw Chunks | Sayan Chaga"
        description="Browse Sayan Chaga’s collection of wild-harvested Siberian chaga extract powder, loose chaga tea, capsules, raw chunks, tinctures, and botanical skincare."
        canonicalPath="/shop"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />

        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-3">
            Siberian Botanical Apothecary
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F3EFE5]">
            The Full Collection
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#D8CBB6]/80 leading-relaxed">
            Small-batch formulations grounded in wild-harvested Siberian birch chaga. Prices shown represent prototype placeholders prepared for WooCommerce store connection.
          </p>
        </div>

        {/* Filter, Search, Sort Toolbar */}
        <div className="border-y border-[#A58B5E]/20 py-5 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by product category">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 border ${
                  selectedCategory === category
                    ? 'bg-[#A58B5E] text-[#101B17] border-[#A58B5E] font-semibold'
                    : 'border-[#A58B5E]/25 text-[#D8CBB6] hover:border-[#A58B5E]/60'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-[#A58B5E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulations..."
                aria-label="Search products"
                className="bg-[#172820] border border-[#A58B5E]/30 pl-9 pr-4 py-2 text-xs text-[#F3EFE5] placeholder-[#D8CBB6]/50 focus:outline-none focus:border-[#A58B5E] w-full sm:w-56"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-[#172820] border border-[#A58B5E]/30 px-3.5 py-2 text-xs text-[#F3EFE5] focus:outline-none focus:border-[#A58B5E]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Alphabetical: A–Z</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border border-[#A58B5E]/20 bg-[#172820]/50 p-12 text-center">
            <p className="font-serif text-3xl text-[#F3EFE5] mb-2">No formulations matched</p>
            <p className="text-sm text-[#D8CBB6]/75 mb-6">
              Try clearing your search query or viewing all botanical categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="px-6 py-3 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} surface="dark" />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
