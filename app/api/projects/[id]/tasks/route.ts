import { and, eq } from "drizzle-orm";
import { db, projects, tasks } from "@flowdesk/db";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

const createTask = z.object({
  columnId: z.string().uuid(),
  title: z.string().trim().min(1).max(200),
  description: z.string().max(20_000).default(""),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = createTask.safeParse(body);
  if (!parsed.success) return apiError("INVALID_TASK", "Invalid task payload.", 400, parsed.error.flatten());

  try {
    const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!project) return apiError("PROJECT_NOT_FOUND", "Project not found.", 404);
    const number = project.nextTaskNumber;
    const [task] = await db.insert(tasks).values({
      workspaceId: project.workspaceId,
      projectId: project.id,
      columnId: parsed.data.columnId,
      number,
      title: parsed.data.title,
      description: parsed.data.description,
      priority: parsed.data.priority,
    }).returning();
    await db.update(projects).set({ nextTaskNumber: number + 1 }).where(eq(projects.id, project.id));
    return Response.json(task, { status: 201 });
  } catch {
    return apiError("TASK_CREATE_FAILED", "Unable to create task.", 409);
  }
}
