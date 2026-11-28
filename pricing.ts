// M2R: agreed tariff per passenger and integrated fee model (variant B).
export const FARE_BANDS = [
  { maxKm: 15, priceEur: 4 },
  { maxKm: 55, priceEur: 9 },
  { maxKm: 155, priceEur: 14 },
  { maxKm: 250, priceEur: 24 },
] as const;

export function calculateFare(distanceKm: number) {
  if (!Number.isFinite(distanceKm) || distanceKm < 0) throw new Error('Ungültige Entfernung');
  if (distanceKm > 250) return { kind: 'chat' as const, distanceKm };
  const band = FARE_BANDS.find((b) => distanceKm <= b.maxKm);
  if (!band) throw new Error('Kein Tarif gefunden');
  // Mitfahrer pays the agreed fare; 5 cents are retained by M2R,
  // and 5 cents are charged to the driver separately in the settlement.
  return {
    kind: 'fixed' as const,
    distanceKm,
    passengerPriceEur: band.priceEur,
    driverPayoutEur: band.priceEur - 0.05,
    m2rFeeFromPassengerEur: 0.05,
    m2rFeeFromDriverEur: 0.05,
    totalM2RRevenueEur: 0.10,
  };
}
export function formatEuro(value: number) {
  return new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' }).format(value);
}
