import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(2, "Company name is required"),
  legal_name: z.string().optional(),
  ntn: z.string().optional(),
  city: z.string().optional(),
  province: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  currency_code: z.literal("PKR").default("PKR"),
  timezone: z.literal("Asia/Karachi").default("Asia/Karachi"),
  fiscal_year_start_month: z.number().int().min(1).max(12).default(7),
  allow_negative_stock: z.boolean().default(false),
  costing_method: z.enum(["weighted_average", "fifo", "standard"]).default("weighted_average"),
});

export const partySchema = z.object({
  party_type: z.enum(["customer", "supplier", "both"]),
  code: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  payment_terms_days: z.number().int().min(0).default(0),
  credit_limit: z.number().min(0).default(0),
});

export const itemSchema = z.object({
  item_type: z.enum([
    "raw_material",
    "yarn",
    "fabric",
    "chemical",
    "dye",
    "packing",
    "consumable",
    "finished_good",
    "semi_finished",
  ]),
  code: z.string().min(1),
  name: z.string().min(2),
  uom_id: z.string().uuid(),
  track_lots: z.boolean().default(false),
  reorder_level: z.number().min(0).default(0),
  standard_cost: z.number().min(0).default(0),
  sales_price: z.number().min(0).default(0),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name").max(120, "Name is too long"),
    email: z.string().trim().email("Enter a valid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password must be 72 characters or fewer"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupInput = z.infer<typeof signupSchema>;

export const journalLineSchema = z.object({
  account_id: z.string().uuid(),
  description: z.string().optional(),
  debit: z.number().min(0),
  credit: z.number().min(0),
}).refine((line) => (line.debit > 0) !== (line.credit > 0) || (line.debit === 0 && line.credit === 0) === false, {
  message: "Each line needs either debit or credit, not both",
});

export type CompanyInput = z.infer<typeof companySchema>;
export type PartyInput = z.infer<typeof partySchema>;
export type ItemInput = z.infer<typeof itemSchema>;
