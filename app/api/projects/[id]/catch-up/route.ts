import { and, eq, gt } from "drizzle-orm";
import { db, events } from "@flowdesk/db";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const since = Number(new URL(request.url).searchParams.get("since") ?? 0);
  const items = await db.select().from(events).where(and(eq(events.streamId, `project:${id}`), gt(events.seq, since)));
  const assigned = items.filter((event) => event.type.includes("assigned")).length;
  const blockers = items.filter((event) => event.type.includes("blocked")).length;
  const decisions = items.filter((event) => event.type.includes("comment")).length;
  const completed = items.filter((event) => event.type.includes("completed")).length;
  return Response.json({ assigned, blockers, decisions, completed, events: items });
}
