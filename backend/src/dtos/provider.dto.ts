import { z } from "zod";
import { HotelSchema } from "../types/hotel.type";
import { InquiryStatusSchema } from "../types/inquiry.type";
import { ReservationStatusSchema } from "../types/reservation.type";

const wholeNumber = (maximum: number) =>
  z.coerce.number().int().min(0).max(maximum);

// Only fields a provider may change. Verification, featuring, publishing and
// ownership stay with the administrator, so they are not accepted here.
const ListingFields = z
  .object({
    name: HotelSchema.shape.name.max(160),
    description: HotelSchema.shape.description.max(5000),
    address: HotelSchema.shape.address.max(300),
    district: z.string().trim().max(120).optional(),
    propertyType: HotelSchema.shape.propertyType.max(80),
    priceMin: wholeNumber(10000000),
    priceMax: wholeNumber(10000000),
    amenities: z.array(z.string().trim().min(1).max(80)).max(30),
    contactPhone: z.string().trim().min(7, "Enter a valid phone number").max(40),
    totalRooms: wholeNumber(10000),
    availableRooms: wholeNumber(10000),
  })
  .strict();

export const ProviderCreateListingDTO = ListingFields;
export type ProviderCreateListingDTO = z.infer<typeof ProviderCreateListingDTO>;

export const ProviderUpdateListingDTO = ListingFields.partial()
  .strict()
  .refine(
    (payload) => Object.values(payload).some((value) => value !== undefined),
    "At least one listing field must be provided",
  );
export type ProviderUpdateListingDTO = z.infer<typeof ProviderUpdateListingDTO>;

export const ProviderUpdateReservationDTO = z
  .object({ status: z.enum(["CONFIRMED", "REJECTED", "COMPLETED"]) })
  .strict();
export type ProviderUpdateReservationDTO = z.infer<typeof ProviderUpdateReservationDTO>;

export const ProviderReplyInquiryDTO = z
  .object({ response: z.string().trim().min(1, "Write a reply first").max(5000) })
  .strict();
export type ProviderReplyInquiryDTO = z.infer<typeof ProviderReplyInquiryDTO>;

const paging = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
};

export const ProviderReservationQueryDTO = z.object({
  ...paging,
  status: ReservationStatusSchema.optional(),
});
export type ProviderReservationQueryDTO = z.infer<typeof ProviderReservationQueryDTO>;

export const ProviderInquiryQueryDTO = z.object({
  ...paging,
  status: InquiryStatusSchema.optional(),
});
export type ProviderInquiryQueryDTO = z.infer<typeof ProviderInquiryQueryDTO>;
