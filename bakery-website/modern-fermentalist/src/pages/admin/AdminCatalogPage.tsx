import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Edit3, Plus, Trash2, Upload, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { AVAILABLE_PRODUCT_IMAGES } from '@/config';
import { useBakery } from '@/context/BakeryContext';
import type { Product, ProductCategory } from '@/types/bakery';
import { formatCurrencyExact, getEventStatus, getRemainingStock } from '@/utils/format';

const CATEGORIES: ProductCategory[] = [
  'Sourdough Loaves',
  'Focaccia & Flatbreads',
  'Sweet Bakes',
  'Seasonal Specials',
];

const EMPTY_FORM: Omit<Product, 'id' | 'slug'> = {
  name: '',
  category: 'Sourdough Loaves',
  price: 14,
  shortDescription: '',
  description: '',
  ingredients: 'Organic bread flour, filtered water, wild levain, sea salt.',
  allergens: ['Wheat'],
  weight: '900g loaf',
  fermentationHours: 36,
  image: '/images/country-sourdough.jpg',
  isActive: true,
  isFeatured: false,
  isSeasonal: false,
  defaultInventoryLimit: 12,
  tastingNotes: '',
};

export function AdminCatalogPage() {
  const {
    products,
    events,
    settings,
    createProduct,
    updateProduct,
    deleteProduct,
    updateInventoryLimit,
  } = useBakery();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'inventory' ? 'inventory' : 'products';
  const [activeTab, setActiveTab] = useState<'products' | 'inventory'>(initialTab);

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, 'id' | 'slug'>>(EMPTY_FORM);
  const [allergenText, setAllergenText] = useState('Wheat');

  // Inventory tab state
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id ?? '');
  const [draftLimits, setDraftLimits] = useState<Record<string, number>>({});

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'inventory' || t === 'products') setActiveTab(t);
  }, [searchParams]);

  const switchTab = (tab: 'products' | 'inventory') => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setAllergenText(EMPTY_FORM.allergens.join(', '));
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      shortDescription: product.shortDescription,
      description: product.description,
      ingredients: product.ingredients,
      allergens: product.allergens,
      weight: product.weight,
      fermentationHours: product.fermentationHours,
      image: product.image,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      isSeasonal: product.isSeasonal,
      defaultInventoryLimit: product.defaultInventoryLimit,
      tastingNotes: product.tastingNotes,
    });
    setAllergenText(product.allergens.join(', '));
    setModalOpen(true);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProductSubmit = (e: FormEvent) => {
    e.preventDefault();
    const allergens = allergenText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      fermentationHours: Number(form.fermentationHours) || 24,
      defaultInventoryLimit: Number(form.defaultInventoryLimit) || 10,
      allergens: allergens.length > 0 ? allergens : ['Wheat'],
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      createProduct(payload);
    }
    setModalOpen(false);
  };

  const selectedEvent = events.find((e) => e.id === selectedEventId) ?? events[0] ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#2A1E17]">Catalog & Inventory</h1>
          <p className="text-sm text-[#5C473B] mt-1">
            Manage bakery menu items, pricing, photography, and per-drop oven inventory caps.
          </p>
        </div>
        {activeTab === 'products' && (
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-xs font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        )}
      </div>

      {/* Horizontal Parent Section Tabs */}
      <div className="border-b border-[#2A1E17]/12 flex items-center gap-6" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'products'}
          onClick={() => switchTab('products')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'products'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Products ({products.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'inventory'}
          onClick={() => switchTab('inventory')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'inventory'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Inventory Limits
        </button>
      </div>

      {/* TAB 1: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden">
          {/* Mobile Product Cards */}
          <div className="md:hidden divide-y divide-[#2A1E17]/8">
            {products.map((product) => (
              <div key={product.id} className="p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-[#2A1E17] truncate">{product.name}</p>
                      <span className="text-sm font-semibold text-[#2A1E17] tabular-nums shrink-0">
                        {formatCurrencyExact(product.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[#7C685A] mt-0.5">
                      {product.category} · Cap {product.defaultInventoryLimit}/drop
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#2A1E17]/8">
                  <button
                    type="button"
                    onClick={() => updateProduct(product.id, { isActive: !product.isActive })}
                    className={`min-h-[38px] text-xs font-medium underline underline-offset-4 ${
                      product.isActive ? 'text-[#3D6B52]' : 'text-[#7C685A]'
                    }`}
                  >
                    {product.isActive ? 'Active' : 'Hidden'}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-[#2A1E17]/15 text-xs font-medium text-[#2A1E17]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-[#DC2626]/20 text-[#B91C1C]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#2A1E17]/10 text-xs text-[#7C685A]">
                  <th className="py-3.5 px-5 font-medium">Product</th>
                  <th className="py-3.5 px-4 font-medium">Category</th>
                  <th className="py-3.5 px-4 font-medium text-right">Price</th>
                  <th className="py-3.5 px-4 font-medium text-right">Default Cap</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A1E17]/8">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAF7F2]/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-[#2A1E17] truncate">{product.name}</p>
                          <p className="text-xs text-[#7C685A] truncate max-w-xs">
                            {product.shortDescription}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5C473B] whitespace-nowrap">
                      {product.category}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#2A1E17] tabular-nums whitespace-nowrap">
                      {formatCurrencyExact(product.price)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-[#5C473B] tabular-nums">
                      {product.defaultInventoryLimit} / drop
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, { isActive: !product.isActive })
                        }
                        className={`text-xs font-medium underline underline-offset-4 ${
                          product.isActive ? 'text-[#3D6B52]' : 'text-[#7C685A]'
                        }`}
                      >
                        {product.isActive ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          aria-label={`Edit ${product.name}`}
                          className="p-2 rounded-lg text-[#5C473B] hover:text-[#2A1E17] hover:bg-[#F3ECE1]"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="p-2 rounded-lg text-[#7C685A] hover:text-[#B91C1C] hover:bg-[#FEF2F2]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: INVENTORY LIMITS */}
      {activeTab === 'inventory' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-4">
            <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {events.map((evt) => {
                const active = evt.id === selectedEvent?.id;
                const status = getEventStatus(evt);
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => {
                      setSelectedEventId(evt.id);
                      setDraftLimits({});
                    }}
                    className={`px-3.5 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#2A1E17] text-[#FAF7F2]'
                        : 'bg-[#F3ECE1] text-[#5C473B] hover:bg-[#E8DEC9]'
                    }`}
                  >
                    {evt.title} ({status})
                  </button>
                );
              })}
            </div>
          </div>

          {selectedEvent && (
            <div className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden">
              <div className="px-5 sm:px-6 py-4 border-b border-[#2A1E17]/8">
                <h2 className="font-serif text-xl text-[#2A1E17]">{selectedEvent.title}</h2>
                <p className="text-xs text-[#7C685A] mt-0.5">
                  Adjust baking limits below. Limits cannot be set lower than already-sold loaves.
                </p>
              </div>

              {/* Mobile Inventory Cards */}
              <div className="md:hidden divide-y divide-[#2A1E17]/8">
                {selectedEvent.productIds.map((pid) => {
                  const product = products.find((p) => p.id === pid);
                  if (!product) return null;
                  const entry = selectedEvent.inventoryByProduct[pid] || { limit: 0, sold: 0 };
                  const remaining = getRemainingStock(selectedEvent, pid);
                  const currentDraft = draftLimits[pid] ?? entry.limit;
                  const isLow = remaining > 0 && remaining <= settings.lowStockThreshold;

                  return (
                    <div key={pid} className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-sm text-[#2A1E17] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#7C685A] tabular-nums">
                              Sold: {entry.sold} · Left: {remaining}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold shrink-0 ${
                            remaining === 0
                              ? 'text-[#B91C1C]'
                              : isLow
                                ? 'text-[#B45B3E]'
                                : 'text-[#3D6B52]'
                          }`}
                        >
                          {remaining === 0 ? 'Sold Out' : isLow ? 'Low Stock' : 'In Stock'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#2A1E17]/8">
                        <label className="text-xs text-[#5C473B]">Drop Limit:</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={entry.sold}
                            max={200}
                            value={currentDraft}
                            aria-label={`Inventory limit for ${product.name}`}
                            onChange={(e) =>
                              setDraftLimits((prev) => ({
                                ...prev,
                                [pid]: Math.max(entry.sold, Number(e.target.value) || 0),
                              }))
                            }
                            className="w-20 px-3 min-h-[40px] rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base text-right tabular-nums"
                          />
                          <button
                            type="button"
                            disabled={currentDraft === entry.limit}
                            onClick={() => {
                              updateInventoryLimit(selectedEvent.id, pid, currentDraft);
                              setDraftLimits((prev) => {
                                const next = { ...prev };
                                delete next[pid];
                                return next;
                              });
                            }}
                            className="px-4 min-h-[40px] rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] disabled:opacity-35"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tablet & Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#2A1E17]/10 text-xs text-[#7C685A]">
                      <th className="py-3.5 px-6 font-medium">Bake</th>
                      <th className="py-3.5 px-4 font-medium text-right">Sold</th>
                      <th className="py-3.5 px-4 font-medium text-right">Remaining</th>
                      <th className="py-3.5 px-4 font-medium">Status</th>
                      <th className="py-3.5 px-6 font-medium text-right">Inventory Limit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2A1E17]/8">
                    {selectedEvent.productIds.map((pid) => {
                      const product = products.find((p) => p.id === pid);
                      if (!product) return null;
                      const entry = selectedEvent.inventoryByProduct[pid] || { limit: 0, sold: 0 };
                      const remaining = getRemainingStock(selectedEvent, pid);
                      const currentDraft = draftLimits[pid] ?? entry.limit;
                      const isLow = remaining > 0 && remaining <= settings.lowStockThreshold;

                      return (
                        <tr key={pid} className="hover:bg-[#FAF7F2]/60">
                          <td className="py-3.5 px-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={product.image}
                                alt={product.name}
                                referrerPolicy="no-referrer"
                                className="w-10 h-10 rounded-lg object-cover bg-[#EFE7DA] shrink-0"
                              />
                              <div>
                                <p className="font-medium text-[#2A1E17]">{product.name}</p>
                                <p className="text-xs text-[#7C685A] tabular-nums">
                                  {formatCurrencyExact(product.price)}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs text-[#5C473B] tabular-nums">
                            {entry.sold}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-sm font-semibold text-[#2A1E17] tabular-nums">
                            {remaining}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium">
                            <span
                              className={
                                remaining === 0
                                  ? 'text-[#B91C1C]'
                                  : isLow
                                    ? 'text-[#B45B3E]'
                                    : 'text-[#3D6B52]'
                              }
                            >
                              {remaining === 0 ? 'Sold Out' : isLow ? 'Low Stock' : 'In Stock'}
                            </span>
                          </td>
                          <td className="py-3.5 px-6 text-right">
                            <div className="inline-flex items-center gap-2">
                              <input
                                type="number"
                                min={entry.sold}
                                max={200}
                                value={currentDraft}
                                aria-label={`Inventory limit for ${product.name}`}
                                onChange={(e) =>
                                  setDraftLimits((prev) => ({
                                    ...prev,
                                    [pid]: Math.max(entry.sold, Number(e.target.value) || 0),
                                  }))
                                }
                                className="w-20 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-sm text-right tabular-nums"
                              />
                              <button
                                type="button"
                                disabled={currentDraft === entry.limit}
                                onClick={() => {
                                  updateInventoryLimit(selectedEvent.id, pid, currentDraft);
                                  setDraftLimits((prev) => {
                                    const next = { ...prev };
                                    delete next[pid];
                                    return next;
                                  });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] disabled:opacity-35 disabled:cursor-not-allowed"
                              >
                                Save
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#2A1E17]/50"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-[#FAF7F2] border border-[#2A1E17]/12 rounded-2xl p-5 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#2A1E17]/10">
              <h2 className="font-serif text-2xl text-[#2A1E17]">
                {editingId ? 'Edit Product' : 'Add New Bake'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close product form"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#5C473B] hover:bg-[#2A1E17]/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Olive & Thyme Sourdough"
                    className="w-full px-3 min-h-[42px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as ProductCategory })
                    }
                    className="w-full px-3 min-h-[42px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">Price ($)</label>
                  <input
                    type="number"
                    min={1}
                    step="0.5"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full px-3 min-h-[42px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Default Cap
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.defaultInventoryLimit}
                    onChange={(e) =>
                      setForm({ ...form, defaultInventoryLimit: Number(e.target.value) })
                    }
                    className="w-full px-3 min-h-[42px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Ferment (hrs)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.fermentationHours}
                    onChange={(e) =>
                      setForm({ ...form, fermentationHours: Number(e.target.value) })
                    }
                    className="w-full px-3 min-h-[42px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">Weight / Size</label>
                  <input
                    type="text"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Allergens (comma separated)
                  </label>
                  <input
                    type="text"
                    value={allergenText}
                    onChange={(e) => setAllergenText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                  />
                </div>
              </div>

              {/* Image Picker & Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-[#2A1E17]">Product Image</label>
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src={form.image}
                    alt="Selected preview"
                    referrerPolicy="no-referrer"
                    className="w-16 h-12 rounded-lg object-cover border border-[#2A1E17]/12 bg-[#EFE7DA]"
                  />
                  <select
                    value={
                      AVAILABLE_PRODUCT_IMAGES.some((i) => i.path === form.image)
                        ? form.image
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) setForm({ ...form, image: e.target.value });
                    }}
                    className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-xs"
                  >
                    <option value="">Choose from bakery photo library...</option>
                    {AVAILABLE_PRODUCT_IMAGES.map((img) => (
                      <option key={img.path} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#2A1E17]/15 bg-white text-xs font-medium text-[#2A1E17] hover:bg-[#F3ECE1] cursor-pointer whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">Ingredients</label>
                <input
                  type="text"
                  value={form.ingredients}
                  onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <span>Active in catalog</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  />
                  <span>Feature on Homepage</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isSeasonal}
                    onChange={(e) => setForm({ ...form, isSeasonal: e.target.checked })}
                  />
                  <span>Seasonal Offering</span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#2A1E17]/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#2A1E17]/15 text-xs font-medium text-[#2A1E17]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24]"
                >
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
