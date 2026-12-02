export function formatSek(amount: number): string {
  return `${new Intl.NumberFormat('sv-SE').format(Math.round(amount))} kr`;
}

export function formatFlightDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours} h ${mins.toString().padStart(2, '0')} min`;
}

export function formatSwedishDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat('sv-SE', {
    day: 'numeric',
    month: 'short',
  }).format(date);
}

export function formatBeachDistance(meters: number): string {
  if (meters <= 50) {
    return 'Direkt vid stranden';
  }
  return `${meters} m till strand`;
}

export function getGuestScoreLabel(score: number): string {
  if (score >= 9.2) return 'Enastående';
  if (score >= 8.7) return 'Utmärkt';
  if (score >= 8.2) return 'Mycket bra';
  return 'Bra';
}

export function formatTravellersLabel(adults: number, children: number): string {
  const adultPart = adults === 1 ? '1 vuxen' : `${adults} vuxna`;
  if (children === 0) return adultPart;
  const childPart = children === 1 ? '1 barn' : `${children} barn`;
  return `${adultPart}, ${childPart}`;
}
