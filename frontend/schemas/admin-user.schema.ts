import { z } from "zod";

export const adminUserCreateSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  role: z.enum(["admin", "user", "provider"], { message: "Role is required" }),
  phoneNumber: z.string().trim().optional(),
  location: z.string().trim().optional(),
  bio: z.string().trim().max(500, "Bio must be 500 characters or less").optional(),
  profileImage: z.string().trim().optional(),
  isActive: z.boolean().optional(),
  emailVerified: z.boolean().optional(),
});

export const adminUserEditSchema = adminUserCreateSchema
  .partial()
  .extend({
    password: z.string().optional(),
  })
  .refine((data) => !data.password || data.password.length >= 6, {
    message: "Password must be at least 6 characters long",
    path: ["password"],
  });

export type AdminUserCreateFormData = z.infer<typeof adminUserCreateSchema>;
export type AdminUserEditFormData = z.infer<typeof adminUserEditSchema>;
