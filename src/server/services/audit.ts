import type { SupabaseClient } from "@supabase/supabase-js";

export type AuditInput = {
  companyId: string;
  actorUserId?: string | null;
  action: "create" | "update" | "approve" | "reject" | "post" | "reverse" | "cancel" | "login";
  entityType: string;
  entityId?: string | null;
  summary: string;
  metadata?: Record<string, unknown>;
};

export async function recordAuditEvent(
  supabase: SupabaseClient,
  input: AuditInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { error } = await supabase.from("audit_events").insert({
    company_id: input.companyId,
    actor_user_id: input.actorUserId ?? null,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    summary: input.summary,
    metadata: input.metadata ?? {},
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
