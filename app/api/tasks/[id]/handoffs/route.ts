import { desc, eq } from "drizzle-orm";
import { db, handoffs, tasks } from "@flowdesk/db";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const items = await db.select().from(handoffs).where(eq(handoffs.taskId, id)).orderBy(desc(handoffs.createdAt));
  return Response.json({ items });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const parsed = z.object({ toUser: z.string().min(1), state: z.string().min(1).max(500), nextStep: z.string().min(1).max(1000), question: z.string().max(1000) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError("INVALID_HANDOFF", "Invalid handoff.", 400, parsed.error.flatten());
  const [task] = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
  if (!task) return apiError("TASK_NOT_FOUND", "Task not found.", 404);
  const [item] = await db.insert(handoffs).values({ workspaceId: task.workspaceId, taskId: id, fromUser: "demo-user", ...parsed.data }).returning();
  return Response.json(item, { status: 201 });
}
