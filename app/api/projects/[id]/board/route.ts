import { and, asc, eq } from "drizzle-orm";
import { columns, db, projects, tasks } from "@flowdesk/db";
import { apiError } from "@/lib/api-error";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!project) return apiError("PROJECT_NOT_FOUND", "Project not found.", 404);
    const boardColumns = await db.select().from(columns).where(and(eq(columns.projectId, id), eq(columns.workspaceId, project.workspaceId))).orderBy(asc(columns.position));
    const boardTasks = await db.select().from(tasks).where(and(eq(tasks.projectId, id), eq(tasks.workspaceId, project.workspaceId))).orderBy(asc(tasks.position));
    return Response.json({ project, columns: boardColumns, tasks: boardTasks, lastSeq: project.lastSeq });
  } catch {
    return apiError("BOARD_UNAVAILABLE", "Unable to load board.", 503);
  }
}
