import type { SupabaseClient } from "@supabase/supabase-js";
import { recordAuditEvent } from "@/server/services/audit";

export type JournalLineInput = {
  accountId: string;
  description?: string;
  debit: number;
  credit: number;
  partyId?: string | null;
};

export async function postJournalEntry(
  supabase: SupabaseClient,
  input: {
    companyId: string;
    entryId: string;
    actorUserId?: string | null;
    lines: JournalLineInput[];
  },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const debit = input.lines.reduce((sum, line) => sum + line.debit, 0);
  const credit = input.lines.reduce((sum, line) => sum + line.credit, 0);

  if (input.lines.length < 2) {
    return { ok: false, error: "A journal needs at least two lines" };
  }
  if (Number(debit.toFixed(2)) !== Number(credit.toFixed(2))) {
    return {
      ok: false,
      error: `Journal is not balanced (debit ${debit.toFixed(2)} vs credit ${credit.toFixed(2)})`,
    };
  }
  for (const line of input.lines) {
    if (line.debit > 0 && line.credit > 0) {
      return { ok: false, error: "A line cannot have both debit and credit" };
    }
    if (line.debit <= 0 && line.credit <= 0) {
      return { ok: false, error: "Each line needs a debit or credit amount" };
    }
  }

  const { data: entry, error: entryError } = await supabase
    .from("journal_entries")
    .select("id, status")
    .eq("id", input.entryId)
    .eq("company_id", input.companyId)
    .single();

  if (entryError || !entry) {
    return { ok: false, error: entryError?.message ?? "Journal not found" };
  }
  if (entry.status === "posted") {
    return { ok: false, error: "Journal is already posted" };
  }

  const { error: deleteError } = await supabase
    .from("journal_lines")
    .delete()
    .eq("journal_entry_id", input.entryId);
  if (deleteError) return { ok: false, error: deleteError.message };

  const { error: linesError } = await supabase.from("journal_lines").insert(
    input.lines.map((line, index) => ({
      company_id: input.companyId,
      journal_entry_id: input.entryId,
      line_no: index + 1,
      account_id: line.accountId,
      description: line.description,
      debit: line.debit,
      credit: line.credit,
      party_id: line.partyId ?? null,
    })),
  );
  if (linesError) return { ok: false, error: linesError.message };

  const { error: postError } = await supabase
    .from("journal_entries")
    .update({ status: "posted", posted_at: new Date().toISOString() })
    .eq("id", input.entryId)
    .eq("company_id", input.companyId);

  if (postError) return { ok: false, error: postError.message };

  await recordAuditEvent(supabase, {
    companyId: input.companyId,
    actorUserId: input.actorUserId,
    action: "post",
    entityType: "journal_entry",
    entityId: input.entryId,
    summary: "Posted journal entry",
    metadata: { debit, credit },
  });

  return { ok: true };
}
