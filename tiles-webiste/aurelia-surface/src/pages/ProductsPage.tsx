import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';
import { ProductCategory } from '@/types';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Porcelain Tiles',
  'Ceramic Tiles',
  'Vitrified Tiles',
  'Large Format Slabs',
  'Marble Effect Surfaces',
  'Stone Effect Surfaces',
  'Wood Effect Surfaces',
];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [materialFilter, setMaterialFilter] = useState('All');
  const [colorFilter, setColorFilter] = useState('All');
  const [finishFilter, setFinishFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [thicknessFilter, setThicknessFilter] = useState('All');
  const [applicationFilter, setApplicationFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'name'>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const mat = searchParams.get('material');
    if (mat) setMaterialFilter(mat);
    const cat = searchParams.get('category') as ProductCategory | null;
    if (cat && CATEGORIES.includes(cat)) setCategory(cat);
  }, [searchParams]);

  const uniqueMaterials = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.material)))],
    []
  );
  const uniqueColors = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.color)))],
    []
  );
  const uniqueFinishes = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.flatMap((p) => p.finishes)))],
    []
  );
  const uniqueSizes = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes)))],
    []
  );
  const uniqueThicknesses = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.thickness)))],
    []
  );
  const uniqueApplications = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.flatMap((p) => p.applications))).sort()],
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (collectionFilter !== 'All' && p.collectionSlug !== collectionFilter) return false;
      if (materialFilter !== 'All' && p.material !== materialFilter) return false;
      if (colorFilter !== 'All' && p.color !== colorFilter) return false;
      if (finishFilter !== 'All' && !p.finishes.includes(finishFilter as never)) return false;
      if (sizeFilter !== 'All' && !p.sizes.includes(sizeFilter)) return false;
      if (thicknessFilter !== 'All' && p.thickness !== thicknessFilter) return false;
      if (applicationFilter !== 'All' && !p.applications.includes(applicationFilter)) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.collectionName.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [
    searchQuery,
    category,
    collectionFilter,
    materialFilter,
    colorFilter,
    finishFilter,
    sizeFilter,
    thicknessFilter,
    applicationFilter,
    sortBy,
  ]);

  const activeFilters = [
    category !== 'All' ? { label: category, clear: () => setCategory('All') } : null,
    collectionFilter !== 'All'
      ? {
          label:
            COLLECTIONS.find((c) => c.slug === collectionFilter)?.name || collectionFilter,
          clear: () => setCollectionFilter('All'),
        }
      : null,
    materialFilter !== 'All'
      ? {
          label: `Material: ${materialFilter}`,
          clear: () => {
            setMaterialFilter('All');
            searchParams.delete('material');
            setSearchParams(searchParams);
          },
        }
      : null,
    colorFilter !== 'All'
      ? { label: `Color: ${colorFilter}`, clear: () => setColorFilter('All') }
      : null,
    finishFilter !== 'All'
      ? { label: `Finish: ${finishFilter}`, clear: () => setFinishFilter('All') }
      : null,
    sizeFilter !== 'All'
      ? { label: `Size: ${sizeFilter}`, clear: () => setSizeFilter('All') }
      : null,
    thicknessFilter !== 'All'
      ? { label: `Thickness: ${thicknessFilter}`, clear: () => setThicknessFilter('All') }
      : null,
    applicationFilter !== 'All'
      ? { label: `Application: ${applicationFilter}`, clear: () => setApplicationFilter('All') }
      : null,
    searchQuery.trim()
      ? { label: `Search: "${searchQuery.trim()}"`, clear: () => setSearchQuery('') }
      : null,
  ].filter(Boolean) as { label: string; clear: () => void }[];

  const clearAll = () => {
    setSearchQuery('');
    setCategory('All');
    setCollectionFilter('All');
    setMaterialFilter('All');
    setColorFilter('All');
    setFinishFilter('All');
    setSizeFilter('All');
    setThicknessFilter('All');
    setApplicationFilter('All');
    setSearchParams({});
  };

  const selectClass =
    'w-full bg-white border border-[#E7E0D5] px-3 py-2 text-xs text-[#242421] focus:outline-none focus:border-[#A58B68]';

  return (
    <>
      <SeoHead
        title="Product Catalogue — Porcelain, Ceramic, Vitrified & Architectural Slabs"
        description="Filter and search 16 architectural porcelain tiles, ceramic wall surfaces, vitrified slabs, and stone-effect tiles by size, thickness, finish, and application."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Product Catalogue' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
                Architectural Surface Index
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#242421]">
                Product Catalogue
              </h1>
              <p className="text-sm sm:text-base text-[#242421]/75">
                Specify surfaces by collection, clay body, finish, dimensional format, and architectural application.
              </p>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 text-[#AAA69E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search surface name, tone..."
                  aria-label="Search product catalogue"
                  className="w-full bg-white border border-[#E7E0D5] pl-10 pr-3.5 py-2.5 text-sm text-[#242421] placeholder:text-[#AAA69E] focus:outline-none focus:border-[#A58B68]"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'newest' | 'name')}
                aria-label="Sort products"
                className="bg-white border border-[#E7E0D5] px-3.5 py-2.5 text-sm text-[#242421] focus:outline-none focus:border-[#A58B68]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="name">Sort: Name (A–Z)</option>
              </select>

              <button
                type="button"
                onClick={() => setFiltersOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#242421]/25 bg-white text-xs uppercase tracking-[0.13em] text-[#242421] hover:border-[#242421] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{filtersOpen ? 'Hide Filters' : 'Technical Filters'}</span>
              </button>
            </div>
          </div>

          {/* Category Quick Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#E7E0D5]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                    : 'bg-white text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Multi-Faceted Filter Drawer */}
          {filtersOpen && (
            <div className="bg-[#E7E0D5]/45 border border-[#E7E0D5] p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Collection
                </label>
                <select
                  value={collectionFilter}
                  onChange={(e) => setCollectionFilter(e.target.value)}
                  className={selectClass}
                >
                  <option value="All">All Collections</option>
                  {COLLECTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Material Class
                </label>
                <select
                  value={materialFilter}
                  onChange={(e) => setMaterialFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueMaterials.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Color Tone
                </label>
                <select
                  value={colorFilter}
                  onChange={(e) => setColorFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueColors.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Surface Finish
                </label>
                <select
                  value={finishFilter}
                  onChange={(e) => setFinishFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueFinishes.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Format / Size
                </label>
                <select
                  value={sizeFilter}
                  onChange={(e) => setSizeFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueSizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Thickness
                </label>
                <select
                  value={thicknessFilter}
                  onChange={(e) => setThicknessFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueThicknesses.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242421]/70 mb-1.5">
                  Application
                </label>
                <select
                  value={applicationFilter}
                  onChange={(e) => setApplicationFilter(e.target.value)}
                  className={selectClass}
                >
                  {uniqueApplications.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={clearAll}
                  className="w-full py-2 border border-[#242421] text-xs uppercase tracking-[0.14em] text-[#242421] hover:bg-[#242421] hover:text-[#F6F4EF] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          )}

          {/* Active Filters & Result Count Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.map((af) => (
                <button
                  key={af.label}
                  type="button"
                  onClick={af.clear}
                  className="inline-flex items-center gap-1.5 bg-white border border-[#242421]/20 px-3 py-1.5 text-xs text-[#242421] hover:border-[#A58B68] cursor-pointer"
                >
                  <span>{af.label}</span>
                  <X className="w-3.5 h-3.5 text-[#AAA69E]" />
                </button>
              ))}
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs uppercase tracking-wider text-[#A58B68] underline underline-offset-4 ml-2 cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>

            <p className="text-xs font-mono text-[#242421]/70 tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} Architectural Surfaces
            </p>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E7E0D5] p-12 text-center space-y-4">
              <h2 className="font-serif text-2xl text-[#242421]">
                No matching surfaces found
              </h2>
              <p className="text-sm text-[#242421]/70">
                Try adjusting or clearing your active material, format, or application filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="px-6 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                Show All 16 Surfaces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
