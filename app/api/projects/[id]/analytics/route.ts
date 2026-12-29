import { and, eq, isNull } from "drizzle-orm";
import { db, tasks } from "@flowdesk/db";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const active = await db.select().from(tasks).where(and(eq(tasks.projectId, id), isNull(tasks.deletedAt)));
  const overdue = active.filter((task) => task.dueAt && task.dueAt < new Date()).length;
  const blocked = active.filter((task) => task.priority === "high").length;
  return Response.json({
    throughput: active.filter((task) => task.columnId).length,
    cycleTimeMedianDays: null,
    workInProgress: active.length,
    overdue,
    blockedAge: blocked,
  });
}
