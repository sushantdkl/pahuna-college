import type { HotelFilters } from "@/lib/validations";

export const emptyHotelFilters: HotelFilters = {
  search: "",
  propertyType: null,
  district: null,
  priceRange: null,
  starRating: null,
  verificationStatus: null,
  amenities: [],
  location: "",
  sortBy: "featured",
};

const textKeys = ["search", "propertyType", "district", "priceRange", "verificationStatus", "location", "sortBy"] as const;
const sortOptions = ["featured", "price-low", "price-high", "rating"];

// Filters live in the address, so a search survives a reload and can be shared as a link
export function filtersFromQuery(query: string): HotelFilters {
  const params = new URLSearchParams(query);
  const filters: HotelFilters = { ...emptyHotelFilters, amenities: params.getAll("amenity") };
  for (const key of textKeys) {
    const value = params.get(key);
    if (value && (key !== "sortBy" || sortOptions.includes(value))) filters[key] = value;
  }
  const rating = Number(params.get("starRating"));
  if (rating >= 1 && rating <= 5) filters.starRating = rating;
  return filters;
}

export function queryFromFilters(filters: HotelFilters) {
  const params = new URLSearchParams();
  for (const key of textKeys) if (filters[key] && filters[key] !== emptyHotelFilters[key]) params.set(key, filters[key]);
  if (filters.starRating) params.set("starRating", String(filters.starRating));
  for (const amenity of filters.amenities) params.append("amenity", amenity);
  return params.toString();
}
