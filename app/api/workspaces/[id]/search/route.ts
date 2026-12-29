import { and, eq, ilike, or } from "drizzle-orm";
import { db, tasks } from "@flowdesk/db";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!query) return Response.json({ items: [] });
  const pattern = `%${query}%`;
  const items = await db.select().from(tasks).where(and(eq(tasks.workspaceId, id), or(ilike(tasks.title, pattern), ilike(tasks.description, pattern))));
  return Response.json({ items });
}
