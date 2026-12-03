import { useState, type FormEvent } from 'react';
import { Calendar, Clock, Edit3, Plus, Trash2, X } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useBakery } from '@/context/BakeryContext';
import type { BreadDropEvent, EventType } from '@/types/bakery';
import {
  formatDateLong,
  formatDateTime,
  generateId,
  getEventStatus,
  getSlotRemaining,
} from '@/utils/format';

function toLocalDatetimeInput(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function AdminDropsPage() {
  const {
    events,
    products,
    orders,
    createEvent,
    updateEvent,
    deleteEvent,
    addPickupSlot,
    updatePickupSlot,
    deletePickupSlot,
  } = useBakery();

  const [activeTab, setActiveTab] = useState<'drops' | 'pickup'>('drops');

  // Event modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<EventType>('Weekly Bread Drop');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [opensAt, setOpensAt] = useState('');
  const [closesAt, setClosesAt] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupLocation, setPickupLocation] = useState(APP_CONFIG.pickupAddress);
  const [isActive, setIsActive] = useState(true);
  const [assignedProductIds, setAssignedProductIds] = useState<string[]>([]);

  // Pickup Schedule tab state
  const [scheduleEventId, setScheduleEventId] = useState<string>(events[0]?.id ?? '');
  const [newSlotStart, setNewSlotStart] = useState('12:00');
  const [newSlotEnd, setNewSlotEnd] = useState('13:00');
  const [newSlotLabel, setNewSlotLabel] = useState('12:00 PM – 1:00 PM');
  const [newSlotMax, setNewSlotMax] = useState(8);

  const openCreateModal = () => {
    const now = new Date();
    const closes = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const pickup = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000);
    const pickupStr = pickup.toISOString().slice(0, 10);

    setEditingId(null);
    setTitle('');
    setType('Weekly Bread Drop');
    setSubtitle('Small-batch naturally leavened loaves baked for weekend pickup.');
    setDescription('Reserve your loaves ahead of time for West Brighton porch pickup.');
    setOpensAt(toLocalDatetimeInput(now.toISOString()));
    setClosesAt(toLocalDatetimeInput(closes.toISOString()));
    setPickupDate(pickupStr);
    setPickupLocation(APP_CONFIG.pickupAddress);
    setIsActive(true);
    setAssignedProductIds(products.filter((p) => p.isActive).map((p) => p.id));
    setModalOpen(true);
  };

  const openEditModal = (evt: BreadDropEvent) => {
    setEditingId(evt.id);
    setTitle(evt.title);
    setType(evt.type);
    setSubtitle(evt.subtitle);
    setDescription(evt.description);
    setOpensAt(toLocalDatetimeInput(evt.opensAt));
    setClosesAt(toLocalDatetimeInput(evt.closesAt));
    setPickupDate(evt.pickupDate);
    setPickupLocation(evt.pickupLocation);
    setIsActive(evt.isActive);
    setAssignedProductIds(evt.productIds);
    setModalOpen(true);
  };

  const toggleAssignedProduct = (pid: string) => {
    setAssignedProductIds((prev) =>
      prev.includes(pid) ? prev.filter((id) => id !== pid) : [...prev, pid]
    );
  };

  const handleSaveEvent = (e: FormEvent) => {
    e.preventDefault();
    const opensIso = new Date(opensAt).toISOString();
    const closesIso = new Date(closesAt).toISOString();

    if (editingId) {
      updateEvent(editingId, {
        title,
        type,
        subtitle,
        description,
        opensAt: opensIso,
        closesAt: closesIso,
        pickupDate,
        pickupLocation,
        isActive,
        productIds: assignedProductIds,
      });
    } else {
      const inventoryByProduct: BreadDropEvent['inventoryByProduct'] = {};
      for (const pid of assignedProductIds) {
        const prod = products.find((p) => p.id === pid);
        inventoryByProduct[pid] = {
          limit: prod?.defaultInventoryLimit ?? 12,
          sold: 0,
        };
      }
      createEvent({
        title,
        type,
        subtitle,
        description,
        opensAt: opensIso,
        closesAt: closesIso,
        pickupDate,
        pickupLocation,
        isActive,
        productIds: assignedProductIds,
        inventoryByProduct,
        pickupSlots: [
          {
            id: generateId('slot'),
            eventId: '',
            date: pickupDate,
            startTime: '09:00',
            endTime: '10:30',
            label: '9:00 AM – 10:30 AM',
            maxOrders: 8,
            bookedOrders: 0,
          },
          {
            id: generateId('slot'),
            eventId: '',
            date: pickupDate,
            startTime: '10:30',
            endTime: '12:00',
            label: '10:30 AM – 12:00 PM',
            maxOrders: 8,
            bookedOrders: 0,
          },
        ],
      });
    }
    setModalOpen(false);
  };

  const scheduleEvent = events.find((e) => e.id === scheduleEventId) ?? events[0] ?? null;

  const handleAddSlot = (e: FormEvent) => {
    e.preventDefault();
    if (!scheduleEvent || !newSlotLabel.trim()) return;
    addPickupSlot(scheduleEvent.id, {
      date: scheduleEvent.pickupDate,
      startTime: newSlotStart,
      endTime: newSlotEnd,
      label: newSlotLabel.trim(),
      maxOrders: Math.max(1, Number(newSlotMax) || 6),
    });
    setNewSlotLabel('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#2A1E17]">Drops & Pickup Schedule</h1>
          <p className="text-sm text-[#5C473B] mt-1">
            Configure independent Bread Drops, seasonal menus, opening schedules, and pickup slot
            capacities.
          </p>
        </div>
        {activeTab === 'drops' && (
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-xs font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            New Bread Drop
          </button>
        )}
      </div>

      {/* Horizontal Parent Section Tabs */}
      <div
        className="border-b border-[#2A1E17]/12 flex items-center gap-6 overflow-x-auto no-scrollbar"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'drops'}
          onClick={() => setActiveTab('drops')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'drops'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Bread Drops & Events ({events.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pickup'}
          onClick={() => setActiveTab('pickup')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'pickup'
              ? 'border-[#B45B3E] text-[#2A1E17]'
              : 'border-transparent text-[#7C685A] hover:text-[#2A1E17]'
          }`}
        >
          Pickup Schedule
        </button>
      </div>

      {/* TAB 1: BREAD DROPS & EVENTS */}
      {activeTab === 'drops' && (
        <div className="space-y-4">
          {events.map((evt) => {
            const status = getEventStatus(evt);
            return (
              <article
                key={evt.id}
                className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-semibold ${
                        status === 'Open'
                          ? 'text-[#3D6B52]'
                          : status === 'Upcoming'
                            ? 'text-[#B45B3E]'
                            : 'text-[#7C685A]'
                      }`}
                    >
                      {status}
                    </span>
                    <span className="text-[#7C685A]" aria-hidden="true">·</span>
                    <span className="text-[#7C685A]">{evt.type}</span>
                    <span className="text-[#7C685A]" aria-hidden="true">·</span>
                    <span className="text-[#5C473B] tabular-nums">
                      {evt.productIds.length} products · {evt.pickupSlots.length} pickup slots
                    </span>
                  </div>
                  <h2 className="font-serif text-xl text-[#2A1E17]">{evt.title}</h2>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5C473B] tabular-nums">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B45B3E] shrink-0" />
                      {formatDateTime(evt.opensAt)} – {formatDateTime(evt.closesAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B45B3E] shrink-0" />
                      Pickup {formatDateLong(evt.pickupDate)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateEvent(evt.id, { isActive: !evt.isActive })}
                    className={`px-3.5 min-h-[40px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                      evt.isActive
                        ? 'border-[#3D6B52]/30 text-[#3D6B52] hover:bg-[#F3ECE1]'
                        : 'border-[#2A1E17]/15 text-[#7C685A] hover:bg-[#F3ECE1]'
                    }`}
                  >
                    {evt.isActive ? 'Enabled' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(evt)}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-lg border border-[#2A1E17]/15 text-xs font-medium text-[#2A1E17] hover:bg-[#F3ECE1]"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteEvent(evt.id)}
                    aria-label={`Delete ${evt.title}`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#7C685A] hover:text-[#B91C1C] hover:bg-[#FEF2F2]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 2: PICKUP SCHEDULE */}
      {activeTab === 'pickup' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#2A1E17]/10 rounded-xl p-4">
            <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {events.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setScheduleEventId(evt.id)}
                  className={`px-3.5 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    scheduleEvent?.id === evt.id
                      ? 'bg-[#2A1E17] text-[#FAF7F2]'
                      : 'bg-[#F3ECE1] text-[#5C473B] hover:bg-[#E8DEC9]'
                  }`}
                >
                  {evt.title}
                </button>
              ))}
            </div>
          </div>

          {scheduleEvent && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Existing Slots & Assigned Orders */}
              <div className="lg:col-span-8 space-y-4">
                {scheduleEvent.pickupSlots.map((slot) => {
                  const remaining = getSlotRemaining(slot.maxOrders, slot.bookedOrders);
                  const slotOrders = orders.filter(
                    (o) => o.pickupSlotId === slot.id && o.status !== 'Cancelled'
                  );
                  const fillPct =
                    slot.maxOrders > 0
                      ? Math.min(100, Math.round((slot.bookedOrders / slot.maxOrders) * 100))
                      : 0;

                  return (
                    <div
                      key={slot.id}
                      className="bg-white border border-[#2A1E17]/10 rounded-xl p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="font-serif text-lg text-[#2A1E17] tabular-nums">
                            {slot.label}
                          </p>
                          <p className="text-xs text-[#7C685A]">
                            {formatDateLong(slot.date)} ·{' '}
                            <span
                              className={
                                remaining === 0 ? 'text-[#B91C1C] font-medium' : 'text-[#3D6B52]'
                              }
                            >
                              {remaining === 0 ? 'Full' : `${remaining} spots left`}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <label className="text-xs text-[#5C473B]">Capacity:</label>
                          <input
                            type="number"
                            min={slot.bookedOrders}
                            max={50}
                            value={slot.maxOrders}
                            aria-label={`Max orders for ${slot.label}`}
                            onChange={(e) =>
                              updatePickupSlot(scheduleEvent.id, slot.id, {
                                maxOrders: Math.max(slot.bookedOrders, Number(e.target.value) || 1),
                              })
                            }
                            className="w-16 px-2 py-1 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-xs text-right tabular-nums"
                          />
                          <button
                            type="button"
                            onClick={() => deletePickupSlot(scheduleEvent.id, slot.id)}
                            aria-label={`Delete slot ${slot.label}`}
                            className="p-1.5 rounded-lg text-[#7C685A] hover:text-[#B91C1C] hover:bg-[#FEF2F2]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="h-2 rounded-full bg-[#F3ECE1] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              remaining === 0 ? 'bg-[#B45B3E]' : 'bg-[#3D6B52]'
                            }`}
                            style={{ width: `${fillPct}%` }}
                          />
                        </div>
                        <p className="text-[11px] text-[#7C685A] tabular-nums">
                          {slot.bookedOrders} / {slot.maxOrders} orders booked
                        </p>
                      </div>

                      {slotOrders.length > 0 && (
                        <div className="pt-3 border-t border-[#2A1E17]/8 space-y-2">
                          <p className="text-xs font-semibold text-[#2A1E17]">
                            Assigned Orders ({slotOrders.length})
                          </p>
                          <div className="divide-y divide-[#2A1E17]/6">
                            {slotOrders.map((ord) => (
                              <div
                                key={ord.id}
                                className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                              >
                                <div>
                                  <span className="font-mono font-medium text-[#2A1E17]">
                                    {ord.orderNumber}
                                  </span>{' '}
                                  · <span className="text-[#2A1E17]">{ord.customerName}</span>
                                </div>
                                <span className="text-[#5C473B]">
                                  {ord.items.map((i) => `${i.quantity}× ${i.productName}`).join(', ')}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Pickup Slot Form */}
              <form
                onSubmit={handleAddSlot}
                className="lg:col-span-4 bg-white border border-[#2A1E17]/10 rounded-xl p-6 space-y-4"
              >
                <h2 className="font-serif text-xl text-[#2A1E17]">Add Pickup Slot</h2>
                <p className="text-xs text-[#7C685A]">
                  Date: {formatDateLong(scheduleEvent.pickupDate)}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1E17] mb-1">Start</label>
                    <input
                      type="time"
                      value={newSlotStart}
                      onChange={(e) => setNewSlotStart(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1E17] mb-1">End</label>
                    <input
                      type="time"
                      value={newSlotEnd}
                      onChange={(e) => setNewSlotEnd(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-xs tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Display Label *
                  </label>
                  <input
                    type="text"
                    required
                    value={newSlotLabel}
                    onChange={(e) => setNewSlotLabel(e.target.value)}
                    placeholder="12:00 PM – 1:00 PM"
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Max Orders Capacity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    required
                    value={newSlotMax}
                    onChange={(e) => setNewSlotMax(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#2A1E17]/15 text-sm tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24]"
                >
                  Add Pickup Slot
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Create / Edit Bread Drop Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#2A1E17]/50"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#2A1E17]/12 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#2A1E17]/10">
              <h2 className="font-serif text-2xl text-[#2A1E17]">
                {editingId ? 'Edit Bread Drop' : 'Create New Bread Drop'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close drop modal"
                className="p-1.5 rounded-lg text-[#5C473B] hover:bg-[#2A1E17]/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Sunday Brunch Sourdough Drop"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Event Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as EventType)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                  >
                    <option value="Weekly Bread Drop">Weekly Bread Drop</option>
                    <option value="Seasonal Preorder">Seasonal Preorder</option>
                    <option value="Special Event Menu">Special Event Menu</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Opens At *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={opensAt}
                    onChange={(e) => setOpensAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Closes At *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={closesAt}
                    onChange={(e) => setClosesAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                    Pickup Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-xs tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1E17] mb-1">
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#2A1E17]/15 text-sm"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-[#2A1E17] mb-2">
                  Assigned Menu Products ({assignedProductIds.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {products.map((prod) => (
                    <label
                      key={prod.id}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#2A1E17]/10 text-xs cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={assignedProductIds.includes(prod.id)}
                        onChange={() => toggleAssignedProduct(prod.id)}
                      />
                      <span className="font-medium text-[#2A1E17] truncate">{prod.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
                <span>Event enabled (respects open/close schedule)</span>
              </label>

              <div className="pt-4 border-t border-[#2A1E17]/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#2A1E17]/15 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24]"
                >
                  {editingId ? 'Save Bread Drop' : 'Create Bread Drop'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
