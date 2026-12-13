import { z } from "zod";

const requiredNumber = (label: string) =>
  z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? undefined : Number(value)),
    z.number({ message: `${label} is required` }).int(`${label} must be a whole number`).min(0, `${label} cannot be negative`),
  );

export const providerListingSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(160),
    propertyType: z.string().trim().min(1, "Type is required"),
    address: z.string().trim().min(1, "Address is required").max(300),
    district: z.string().trim().max(120).optional(),
    contactPhone: z.string().trim().min(7, "Enter a phone number guests can call").max(40),
    priceMin: requiredNumber("Lowest price"),
    priceMax: requiredNumber("Highest price"),
    totalRooms: requiredNumber("Total rooms"),
    availableRooms: requiredNumber("Available rooms"),
    amenities: z.array(z.string().trim().min(1).max(80)).max(30),
    description: z.string().trim().min(1, "Description is required").max(5000),
  })
  .refine((listing) => listing.priceMax >= listing.priceMin, {
    message: "Highest price cannot be lower than the lowest price",
    path: ["priceMax"],
  })
  .refine((listing) => listing.availableRooms <= listing.totalRooms, {
    message: "Available rooms cannot be more than total rooms",
    path: ["availableRooms"],
  });
