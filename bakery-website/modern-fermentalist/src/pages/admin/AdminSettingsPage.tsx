import { useState, type FormEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useBakery } from '@/context/BakeryContext';
import type { PaymentMethod } from '@/types/bakery';
import { formatDateTime } from '@/utils/format';

const ALL_PAYMENT_METHODS: PaymentMethod[] = ['Zelle', 'Venmo', 'Cash'];

export function AdminSettingsPage() {
  const {
    siteContent,
    settings,
    contactMessages,
    newsletterCount,
    updateSiteContent,
    updateSettings,
    resetDemoData,
  } = useBakery();

  const [activeTab, setActiveTab] = useState<'content' | 'settings'>('content');

  // Local editable drafts
  const [contentForm, setContentForm] = useState(siteContent);
  const [settingsForm, setSettingsForm] = useState(settings);

  const handleSaveContent = (e: FormEvent) => {
    e.preventDefault();
    updateSiteContent(contentForm);
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    updateSettings({
      ...settingsForm,
      lowStockThreshold: Math.max(1, Number(settingsForm.lowStockThreshold) || 3),
      maxQuantityPerProduct: Math.max(1, Number(settingsForm.maxQuantityPerProduct) || 6),
    });
  };

  const togglePayment = (method: PaymentMethod) => {
    setSettingsForm((prev) => {
      const exists = prev.acceptedPayments.includes(method);
      const next = exists
        ? prev.acceptedPayments.filter((m) => m !== method)
        : [...prev.acceptedPayments, method];
      return { ...prev, acceptedPayments: next.length > 0 ? next : prev.acceptedPayments };
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#2A1E17]">Site Content & Settings</h1>
        <p className="text-sm text-[#5C473B] mt-1">
          Edit storefront copy, payment handles, inventory thresholds, and review the Google Sheets
          API architecture.
        </p>
      </div>

      {/* Horizontal Parent Section Tabs */}
      <div
        className="border-b border-[#2A1E17]/12 flex items-center gap-6 overflow-x-auto no-scrollbar"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'content'}
          onClick={() => setActiveTab('content')}
          className={`pb-3 min-h-[42px] text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'content'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Website Content
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
          className={`pb-3 min-h-[42px] text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'settings'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Settings & API Integration
        </button>
      </div>

      {/* TAB 1: WEBSITE CONTENT */}
      {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveContent}
            className="lg:col-span-7 bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-serif text-xl text-[#2A1E17]">Storefront Copy</h2>

            <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer min-h-[36px]">
              <input
                type="checkbox"
                checked={contentForm.announcementEnabled}
                onChange={(e) =>
                  setContentForm({ ...contentForm, announcementEnabled: e.target.checked })
                }
                className="w-4 h-4 accent-[#B45B3E]"
              />
              <span>Show top announcement strip on public website</span>
            </label>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Announcement Strip Text
              </label>
              <input
                type="text"
                value={contentForm.announcementText}
                onChange={(e) =>
                  setContentForm({ ...contentForm, announcementText: e.target.value })
                }
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Homepage Hero Headline
              </label>
              <input
                type="text"
                value={contentForm.heroTitle}
                onChange={(e) => setContentForm({ ...contentForm, heroTitle: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Homepage Hero Subtitle
              </label>
              <textarea
                rows={3}
                value={contentForm.heroSubtitle}
                onChange={(e) => setContentForm({ ...contentForm, heroSubtitle: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Craftsmanship Heading
              </label>
              <input
                type="text"
                value={contentForm.bakerNoteTitle}
                onChange={(e) =>
                  setContentForm({ ...contentForm, bakerNoteTitle: e.target.value })
                }
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Craftsmanship Note
              </label>
              <textarea
                rows={3}
                value={contentForm.bakerNoteBody}
                onChange={(e) =>
                  setContentForm({ ...contentForm, bakerNoteBody: e.target.value })
                }
                className="w-full px-3 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Pickup Hours Line
              </label>
              <input
                type="text"
                value={contentForm.pickupHours}
                onChange={(e) => setContentForm({ ...contentForm, pickupHours: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm sm:text-xs font-medium hover:bg-[#3F2E24] transition-colors"
            >
              Publish Storefront Changes
            </button>
          </form>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-2">
              <p className="text-xs text-[#7C685A]">Newsletter List</p>
              <p className="font-serif text-3xl text-[#2A1E17] tabular-nums">{newsletterCount}</p>
              <p className="text-xs text-[#5C473B]">
                Staten Island neighbors signed up for Bread Drop launch alerts.
              </p>
            </div>

            <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4">
              <h3 className="font-serif text-lg text-[#2A1E17]">
                Contact Form Inquiries ({contactMessages.length})
              </h3>
              {contactMessages.length === 0 ? (
                <p className="text-xs text-[#7C685A]">
                  Messages sent from the public Contact page will appear here.
                </p>
              ) : (
                <div className="divide-y divide-[#2A1E17]/8">
                  {contactMessages.map((msg) => (
                    <div key={msg.id} className="py-3 first:pt-0 space-y-1 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#2A1E17]">{msg.name}</span>
                        <span className="text-[#7C685A] tabular-nums">
                          {formatDateTime(msg.createdAt)}
                        </span>
                      </div>
                      <p className="text-[#B45B3E]">{msg.topic}</p>
                      <p className="text-[#5C473B] leading-relaxed">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SETTINGS & API ARCHITECTURE */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveSettings}
            className="lg:col-span-7 bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-serif text-xl text-[#2A1E17]">Bakery & Payment Settings</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settingsForm.contactEmail}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  value={settingsForm.contactPhone}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, contactPhone: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                Default Pickup Location
              </label>
              <input
                type="text"
                value={settingsForm.pickupLocation}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, pickupLocation: e.target.value })
                }
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Zelle Handle / Email
                </label>
                <input
                  type="text"
                  value={settingsForm.zelleHandle}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, zelleHandle: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Venmo Handle
                </label>
                <input
                  type="text"
                  value={settingsForm.venmoHandle}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, venmoHandle: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Low-Stock Label Threshold
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={settingsForm.lowStockThreshold}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      lowStockThreshold: Number(e.target.value),
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Max Qty Per Product / Order
                </label>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={settingsForm.maxQuantityPerProduct}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      maxQuantityPerProduct: Number(e.target.value),
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-base sm:text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-medium text-[#2A1E17]">Accepted Payment Methods</p>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
                {ALL_PAYMENT_METHODS.map((method) => (
                  <label
                    key={method}
                    className="inline-flex items-center gap-2 cursor-pointer min-h-[36px]"
                  >
                    <input
                      type="checkbox"
                      checked={settingsForm.acceptedPayments.includes(method)}
                      onChange={() => togglePayment(method)}
                      className="w-4 h-4 accent-[#B45B3E]"
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm sm:text-xs font-medium hover:bg-[#3F2E24] transition-colors"
            >
              Save Settings
            </button>
          </form>

          {/* Google Sheets / Cloudflare Architecture Card + Reset Demo */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-3.5 text-xs">
              <h3 className="font-serif text-xl text-[#2A1E17]">
                Google Sheets Integration Readiness
              </h3>
              <p className="text-[#5C473B] leading-relaxed">
                This proof of concept runs against a local browser persistence adapter (
                <span className="font-mono text-[#2A1E17] break-all">
                  VITE_API_MODE={APP_CONFIG.apiMode}
                </span>
                ) so you can test the complete ordering and inventory workflow offline without a
                live spreadsheet connected.
              </p>
              <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/10 space-y-2 font-mono text-[11px] text-[#2A1E17] overflow-x-auto">
                <p className="break-words">
                  GET /api/menu — Active drops, catalog, authoritative prices, live stock, slots
                </p>
                <p className="break-words">
                  POST /api/order — Schedule lock, atomic stock validation, idempotency guard
                </p>
              </div>
              <p className="text-[#5C473B] leading-relaxed">
                To connect your production Cloudflare Pages Functions + Google Apps Script backend,
                set <span className="font-mono text-[#2A1E17]">VITE_API_MODE=live</span> and{' '}
                <span className="font-mono text-[#2A1E17]">VITE_API_BASE_URL</span> in your
                deployment environment.
              </p>
            </div>

            <div className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 space-y-3">
              <h3 className="font-serif text-lg text-[#2A1E17]">Demo Data Controls</h3>
              <p className="text-xs text-[#5C473B] leading-relaxed">
                Restore the original seeded Bread Drops, 1-left Cinnamon Rolls inventory test case,
                and sample Staten Island orders.
              </p>
              <button
                type="button"
                onClick={resetDemoData}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#2A1E17]/20 bg-white text-xs font-medium text-[#2A1E17] hover:bg-[#FAF7F2] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
