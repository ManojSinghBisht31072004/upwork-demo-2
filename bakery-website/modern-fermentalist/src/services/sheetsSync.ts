import { APP_CONFIG } from '@/config';
import type { ContactMessage, Order } from '@/types/bakery';

/**
 * Sends customer data to the Google Apps Script web app, which writes it into
 * the Google Sheet. Failed sends are queued in localStorage and retried the
 * next time the site loads, so an order is not lost if the network blips.
 */

type SheetsPayload =
  | { type: 'order'; data: Order }
  | { type: 'contact'; data: ContactMessage }
  | { type: 'newsletter'; data: { email: string; source: string } };

const QUEUE_KEY = `${APP_CONFIG.storagePrefix}_sheets_queue`;
const TIMEOUT_MS = 10000;

export function isSheetsEnabled(): boolean {
  return Boolean(APP_CONFIG.sheetsUrl);
}

async function post(payload: SheetsPayload): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // text/plain avoids a CORS preflight, which Apps Script cannot answer.
    const res = await fetch(APP_CONFIG.sheetsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, token: APP_CONFIG.sheetsToken }),
      redirect: 'follow',
      signal: controller.signal,
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !body?.ok) {
      throw new Error(body?.error || `Google Sheets sync failed (HTTP ${res.status}).`);
    }
  } finally {
    clearTimeout(timer);
  }
}

function readQueue(): SheetsPayload[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]') as SheetsPayload[];
  } catch {
    return [];
  }
}

function writeQueue(queue: SheetsPayload[]): void {
  try {
    if (queue.length) localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    else localStorage.removeItem(QUEUE_KEY);
  } catch {
    /* storage unavailable — nothing more we can do */
  }
}

/**
 * Sends one submission to the sheet. Never throws: on failure it is queued for
 * a later retry, so the customer's checkout is never blocked by the sheet.
 */
export async function sendToSheets(payload: SheetsPayload): Promise<boolean> {
  if (!isSheetsEnabled()) return false;
  try {
    await post(payload);
    return true;
  } catch (err) {
    console.warn('[sheets] queued for retry:', err);
    writeQueue([...readQueue(), payload]);
    return false;
  }
}

/** Retries anything that failed earlier. Called once when the site loads. */
export async function flushSheetsQueue(): Promise<void> {
  if (!isSheetsEnabled()) return;
  const queue = readQueue();
  if (!queue.length) return;
  const remaining: SheetsPayload[] = [];
  for (const item of queue) {
    try {
      await post(item); // the Apps Script skips duplicates, so retries are safe
    } catch {
      remaining.push(item);
    }
  }
  writeQueue(remaining);
}
