import type { BreadDropEvent, EventStatus } from '@/types/bakery';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrencyExact(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateLong(dateStr: string): string {
  const safe = dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`;
  const date = new Date(safe);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatDateShort(dateStr: string): string {
  const safe = dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`;
  const date = new Date(safe);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(isoStr: string): string {
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return isoStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function getEventStatus(event: BreadDropEvent, now: Date = new Date()): EventStatus {
  if (!event.isActive) return 'Closed';
  const opens = new Date(event.opensAt).getTime();
  const closes = new Date(event.closesAt).getTime();
  const current = now.getTime();
  if (current < opens) return 'Upcoming';
  if (current > closes) return 'Closed';
  return 'Open';
}

export function getRemainingStock(event: BreadDropEvent, productId: string): number {
  const entry = event.inventoryByProduct[productId];
  if (!entry) return 0;
  return Math.max(0, entry.limit - entry.sold);
}

export function getSlotRemaining(maxOrders: number, bookedOrders: number): number {
  return Math.max(0, maxOrders - bookedOrders);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
