import { apiGet, apiPatch, apiPost } from "./axios-instance";

export type ProviderListing = {
  _id: string;
  name: string;
  description: string;
  address: string;
  district?: string;
  propertyType: string;
  priceMin?: number;
  priceMax?: number;
  amenities: string[];
  contactPhone?: string;
  images: string[];
  totalRooms?: number;
  availableRooms?: number;
  isVerified: boolean;
  status: "PUBLISHED" | "IN_REVIEW" | "PAUSED";
  updatedAt: string;
};

export type ProviderListingInput = {
  name: string;
  description: string;
  address: string;
  district?: string;
  propertyType: string;
  priceMin: number;
  priceMax: number;
  amenities: string[];
  contactPhone: string;
  totalRooms: number;
  availableRooms: number;
};

export type ProviderReservation = {
  _id: string;
  listing: string;
  room: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  numberOfRooms: number;
  specialRequests?: string;
  estimatedTotal: number;
  status: "PENDING" | "CONFIRMED" | "REJECTED" | "CANCELLED" | "COMPLETED";
  createdAt: string;
};

export type ProviderInquiry = {
  _id: string;
  listing: string;
  travellerName: string;
  title: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESPONDED" | "CLOSED";
  response?: string;
  createdAt: string;
};

export type ProviderOverview = {
  listings: number;
  publishedListings: number;
  listingsInReview: number;
  pendingReservations: number;
  confirmedReservations: number;
  newInquiries: number;
  recentReservations: ProviderReservation[];
};

function query(params: { page?: number; status?: string }) {
  const search = new URLSearchParams({ page: String(params.page || 1), limit: "20" });
  if (params.status) search.set("status", params.status);
  return search.toString();
}

export const getProviderOverview = () => apiGet<ProviderOverview>("/provider/overview", true);
export const getProviderListings = () => apiGet<ProviderListing[]>("/provider/listings", true);
export const createProviderListing = (data: ProviderListingInput) =>
  apiPost<ProviderListing>("/provider/listings", data, true);
export const updateProviderListing = (id: string, data: Partial<ProviderListingInput>) =>
  apiPatch<ProviderListing>(`/provider/listings/${id}`, data, true);
export const getProviderReservations = (params: { page?: number; status?: string }) =>
  apiGet<ProviderReservation[]>(`/provider/reservations?${query(params)}`, true);
export const updateProviderReservation = (id: string, status: "CONFIRMED" | "REJECTED" | "COMPLETED") =>
  apiPatch<ProviderReservation>(`/provider/reservations/${id}`, { status }, true);
export const getProviderInquiries = (params: { page?: number; status?: string }) =>
  apiGet<ProviderInquiry[]>(`/provider/inquiries?${query(params)}`, true);
export const replyToProviderInquiry = (id: string, response: string) =>
  apiPatch<ProviderInquiry>(`/provider/inquiries/${id}`, { response }, true);
