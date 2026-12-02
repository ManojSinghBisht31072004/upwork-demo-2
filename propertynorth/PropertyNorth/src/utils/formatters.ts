import type { ListingStatus, PortalId, PropertyRecord } from '@/types/property';

const cadWholeFormatter = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  maximumFractionDigits: 0,
});

const cadDecimalFormatter = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const integerFormatter = new Intl.NumberFormat('en-CA');

export function formatCurrencyCAD(amount: number, showDecimals = false): string {
  return showDecimals ? cadDecimalFormatter.format(amount) : cadWholeFormatter.format(amount);
}

export function formatPropertyPrice(property: PropertyRecord): string {
  if (property.price == null || property.listingType === 'none') {
    return property.listingStatus;
  }

  switch (property.priceUnit) {
    case 'monthly':
      return `${formatCurrencyCAD(property.price)}/mo`;
    case 'psf-annual':
      return `${formatCurrencyCAD(property.price, property.price % 1 !== 0)}/sq ft/yr`;
    case 'total':
    default:
      return formatCurrencyCAD(property.price);
  }
}

export function formatSqFt(sqft?: number): string {
  if (!sqft) return '—';
  return `${integerFormatter.format(sqft)} sq ft`;
}

export function formatFullAddress(property: PropertyRecord): string {
  const street = property.unit ? `${property.unit} – ${property.address}` : property.address;
  return `${street}, ${property.city}, ${property.provinceCode} ${property.postalCode}`;
}

export function formatShortDate(isoDate?: string): string {
  if (!isoDate) return 'Immediate';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isListedStatus(status: ListingStatus): boolean {
  return status === 'For Rent' || status === 'For Sale' || status === 'For Lease';
}

export function getPortalForProperty(property: PropertyRecord): PortalId {
  if (property.category === 'residential-rental') return 'rentals';
  if (property.category === 'commercial') return 'commercial';
  return 'sale';
}
