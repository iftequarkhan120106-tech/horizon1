import { z } from "zod";

export const ALLOWED_SERVICES = [
  "Digital Marketing",
  "Social Media Marketing",
  "Advertising",
  "Branding",
  "Content Creation",
  "Web & Digital Solutions",
  "Other",
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150, "Email must be under 150 characters"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number must be at least 7 digits")
    .max(20, "Phone number must be under 20 characters")
    .regex(/^[0-9+\s()-]+$/, "Phone number contains invalid characters"),
  company: z
    .string()
    .trim()
    .max(100, "Company name must be under 100 characters")
    .optional()
    .or(z.literal("")),
  service: z.enum(ALLOWED_SERVICES, {
    message: "Please select a valid service option",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be under 5000 characters"),
  // Honeypot field - must be empty
  website: z
    .string()
    .max(0, "Bot submission detected")
    .optional()
    .or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
