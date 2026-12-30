import { newId, sql } from "./db";

export async function audit(actorId: string | null, action: string, entity: string, entityId?: string, detail?: string) {
  await sql(
    "insert into audit_logs (id, actor_id, action, entity, entity_id, detail) values ($1,$2,$3,$4,$5,$6)",
    [newId("aud"), actorId, action, entity, entityId ?? null, detail ?? null],
  );
}
