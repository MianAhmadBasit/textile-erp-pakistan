/** Lightweight domain types aligned to Supabase migrations. */

export type DocumentStatus =
  | "draft"
  | "confirmed"
  | "posted"
  | "cancelled"
  | "closed"
  | "pending_approval"
  | "approved"
  | "released"
  | "in_progress"
  | "completed"
  | "reversed";

export type ItemType =
  | "raw_material"
  | "yarn"
  | "fabric"
  | "chemical"
  | "dye"
  | "packing"
  | "consumable"
  | "finished_good"
  | "semi_finished";

export type CostingMethod = "weighted_average" | "fifo" | "standard";

export type Company = {
  id: string;
  name: string;
  currency_code: "PKR" | string;
  timezone: string;
  allow_negative_stock: boolean;
  costing_method: CostingMethod;
};
