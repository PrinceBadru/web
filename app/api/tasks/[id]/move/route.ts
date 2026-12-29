import { and, eq } from "drizzle-orm";
import { db, events, mutationLog, projects, tasks } from "@flowdesk/db";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

const moveSchema = z.object({
  columnId: z.string().uuid(),
  mutationId: z.string().min(8).max(128),
  baseVersion: z.number().int().nonnegative(),
  neighbourIds: z.array(z.string().uuid()).optional().default([]),
});

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = moveSchema.safeParse(body);
  if (!parsed.success) return apiError("INVALID_MOVE", "Invalid move payload.", 400, parsed.error.flatten());

  try {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    if (!task) return apiError("TASK_NOT_FOUND", "Task not found.", 404);
    const [existing] = await db.select().from(mutationLog).where(and(eq(mutationLog.actorId, "demo-user"), eq(mutationLog.mutationId, parsed.data.mutationId), eq(mutationLog.entityId, id))).limit(1);
    if (existing) return Response.json(existing.response, { status: existing.status });

    if (task.version !== parsed.data.baseVersion) {
      return apiError("CONFLICT", "Task changed since your base version.", 409, { currentVersion: task.version, currentColumnId: task.columnId });
    }
    const [project] = await db.select().from(projects).where(eq(projects.id, task.projectId)).limit(1);
    if (!project) return apiError("PROJECT_NOT_FOUND", "Project not found.", 404);
    const seq = project.lastSeq + 1;
    const [moved] = await db.update(tasks).set({ columnId: parsed.data.columnId, version: task.version + 1 }).where(eq(tasks.id, id)).returning();
    await db.update(projects).set({ lastSeq: seq }).where(eq(projects.id, project.id));
    const [event] = await db.insert(events).values({
      workspaceId: task.workspaceId,
      streamId: `project:${project.id}`,
      seq,
      actorId: "demo-user",
      mutationId: parsed.data.mutationId,
      entityId: id,
      type: "task.moved",
      version: moved.version,
      changes: { columnId: { from: task.columnId, to: parsed.data.columnId } },
      publishedAt: null,
    }).returning();
    const response = { task: moved, event };
    await db.insert(mutationLog).values({ workspaceId: task.workspaceId, actorId: "demo-user", mutationId: parsed.data.mutationId, entityId: id, status: 200, response });
    return Response.json(response);
  } catch (error) {
    return apiError("MOVE_FAILED", "Unable to move task.", 409, String(error));
  }
}
