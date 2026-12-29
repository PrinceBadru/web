import { asc, eq } from "drizzle-orm";
import { comments, db, tasks } from "@flowdesk/db";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const items = await db.select().from(comments).where(eq(comments.taskId, id)).orderBy(asc(comments.createdAt));
  return Response.json({ items });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const parsed = z.object({ body: z.string().trim().min(1).max(20_000) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError("INVALID_COMMENT", "Invalid comment.", 400, parsed.error.flatten());
  const [task] = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
  if (!task) return apiError("TASK_NOT_FOUND", "Task not found.", 404);
  const [comment] = await db.insert(comments).values({ workspaceId: task.workspaceId, taskId: id, authorId: "demo-user", body: parsed.data.body }).returning();
  return Response.json(comment, { status: 201 });
}
