import { and, asc, eq, gt } from "drizzle-orm";
import { db, events, projects } from "@flowdesk/db";
import { apiError } from "@/lib/api-error";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const after = Number(new URL(request.url).searchParams.get("after") ?? 0);
  if (!Number.isInteger(after) || after < 0) return apiError("INVALID_CURSOR", "after must be a non-negative integer.", 400);
  try {
    const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!project) return apiError("PROJECT_NOT_FOUND", "Project not found.", 404);
    const streamId = `project:${id}`;
    const items = await db.select().from(events).where(and(eq(events.streamId, streamId), gt(events.seq, after))).orderBy(asc(events.seq));
    return Response.json({ items, lastSeq: project.lastSeq, gap: project.lastSeq - after > 500 });
  } catch {
    return apiError("EVENTS_UNAVAILABLE", "Unable to load events.", 503);
  }
}
