const plain = (value: unknown) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");

export const typeKey = (value: unknown) => String(value ?? "").trim().toUpperCase().replace(/[\s-]+/g, "_");

const priceOf = (hotel: Record<string, any>) => hotel.priceFrom ?? hotel.priceMin ?? null;
const ratingOf = (hotel: Record<string, any>) => hotel.rating ?? hotel.starRating ?? null;

function matches(hotel: Record<string, any>, filters: Record<string, any>) {
  const extras = [...(hotel.amenities ?? []), ...(hotel.services ?? [])];
  const place = [hotel.district, hotel.area, hotel.address].filter(Boolean).join(" ").toLowerCase();
  const text = [hotel.name, hotel.shortDesc, hotel.typeLabel, hotel.propertyType, place, ...extras].join(" ").toLowerCase();

  const words = String(filters.search ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.every((word) => text.includes(word))) return false;
  if (filters.propertyType && typeKey(hotel.propertyType) !== filters.propertyType) return false;
  if (filters.district && !place.includes(filters.district.toLowerCase())) return false;
  if (filters.location && !place.includes(filters.location.trim().toLowerCase())) return false;
  if (filters.verificationStatus && hotel.verificationStatus !== filters.verificationStatus) return false;
  if (filters.starRating && !(ratingOf(hotel) >= filters.starRating)) return false;
  if (filters.priceRange) {
    const [min, max] = filters.priceRange.split("-").map(Number);
    const price = priceOf(hotel);
    if (price == null || price < min || (max && price >= max)) return false;
  }
  return (filters.amenities ?? []).every((wanted: string) => extras.some((item) => plain(item) === plain(wanted)));
}

export function filterAndSortHotels<T extends Record<string, any>>(hotels: T[], filters: Record<string, any> = {}) {
  const found = hotels.filter((hotel) => matches(hotel, filters));
  // listings without a price or rating go last, whichever way the list is sorted
  if (filters.sortBy === "price-low") return found.sort((a, b) => (priceOf(a) ?? Infinity) - (priceOf(b) ?? Infinity));
  if (filters.sortBy === "price-high") return found.sort((a, b) => (priceOf(b) ?? -1) - (priceOf(a) ?? -1));
  if (filters.sortBy === "rating") return found.sort((a, b) => (ratingOf(b) ?? -1) - (ratingOf(a) ?? -1));
  return found.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
}

// Offer only choices that exist in the listings, most common first, so no filter leads to an empty page by itself
export function filterChoices(hotels: Record<string, any>[]) {
  const types = new Map<string, { label: string; count: number }>();
  const amenities = new Map<string, { label: string; count: number }>();
  const add = (map: typeof types, key: string, label: string) => {
    if (key) map.set(key, { label: map.get(key)?.label ?? label, count: (map.get(key)?.count ?? 0) + 1 });
  };
  for (const hotel of hotels) {
    const key = typeKey(hotel.propertyType);
    const words = key.replace(/_/g, " ").toLowerCase();
    add(types, key, hotel.typeLabel || words.replace(/\b[a-z]/g, (letter) => letter.toUpperCase()));
    for (const item of [...(hotel.amenities ?? []), ...(hotel.services ?? [])]) add(amenities, plain(item), item);
  }
  const ranked = (map: typeof types) => [...map.entries()].sort((a, b) => b[1].count - a[1].count);
  return {
    types: ranked(types).map(([value, { label }]) => ({ value, label })),
    amenities: ranked(amenities).slice(0, 16).map(([, { label }]) => label),
  };
}
