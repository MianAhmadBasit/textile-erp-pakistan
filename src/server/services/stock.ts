import type { SupabaseClient } from "@supabase/supabase-js";

export type StockMovementInput = {
  companyId: string;
  warehouseId: string;
  itemId: string;
  lotId?: string | null;
  movementType:
    | "receipt"
    | "issue"
    | "transfer_in"
    | "transfer_out"
    | "adjustment"
    | "production_in"
    | "production_out"
    | "wastage";
  quantity: number;
  unitCost?: number;
  sourceDocumentType: string;
  sourceDocumentId: string;
  allowNegativeStock: boolean;
  createdBy?: string | null;
  notes?: string;
};

/**
 * Applies a stock movement and updates the balance in one logical unit of work.
 * Callers must wrap multi-document posts in a DB transaction / RPC for atomicity.
 */
export async function applyStockMovement(
  supabase: SupabaseClient,
  input: StockMovementInput,
): Promise<{ ok: true; balance: number } | { ok: false; error: string }> {
  if (input.quantity === 0) {
    return { ok: false, error: "Quantity cannot be zero" };
  }

  const signed =
    input.movementType === "issue" ||
    input.movementType === "transfer_out" ||
    input.movementType === "production_out" ||
    input.movementType === "wastage"
      ? -Math.abs(input.quantity)
      : Math.abs(input.quantity);

  const { data: existing, error: balanceError } = await supabase
    .from("stock_balances")
    .select("id, quantity_on_hand, average_cost")
    .eq("company_id", input.companyId)
    .eq("warehouse_id", input.warehouseId)
    .eq("item_id", input.itemId)
    .is("lot_id", input.lotId ?? null)
    .maybeSingle();

  if (balanceError) {
    return { ok: false, error: balanceError.message };
  }

  const currentQty = Number(existing?.quantity_on_hand ?? 0);
  const nextQty = currentQty + signed;

  if (nextQty < 0 && !input.allowNegativeStock) {
    return {
      ok: false,
      error: "Negative stock is blocked for this company. Adjust quantity or obtain authorized override.",
    };
  }

  const { error: movementError } = await supabase.from("stock_movements").insert({
    company_id: input.companyId,
    warehouse_id: input.warehouseId,
    item_id: input.itemId,
    lot_id: input.lotId ?? null,
    movement_type: input.movementType,
    quantity: signed,
    unit_cost: input.unitCost ?? 0,
    source_document_type: input.sourceDocumentType,
    source_document_id: input.sourceDocumentId,
    notes: input.notes,
    created_by: input.createdBy ?? null,
  });

  if (movementError) {
    return { ok: false, error: movementError.message };
  }

  // Weighted-average cost on receipts
  let averageCost = Number(existing?.average_cost ?? 0);
  if (signed > 0 && (input.unitCost ?? 0) > 0) {
    const incomingCost = input.unitCost ?? 0;
    averageCost =
      currentQty <= 0
        ? incomingCost
        : (currentQty * averageCost + signed * incomingCost) / (currentQty + signed);
  }

  if (existing?.id) {
    const { error: updateError } = await supabase
      .from("stock_balances")
      .update({
        quantity_on_hand: nextQty,
        average_cost: averageCost,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id);
    if (updateError) return { ok: false, error: updateError.message };
  } else {
    const { error: insertError } = await supabase.from("stock_balances").insert({
      company_id: input.companyId,
      warehouse_id: input.warehouseId,
      item_id: input.itemId,
      lot_id: input.lotId ?? null,
      quantity_on_hand: nextQty,
      average_cost: averageCost,
    });
    if (insertError) return { ok: false, error: insertError.message };
  }

  return { ok: true, balance: nextQty };
}
