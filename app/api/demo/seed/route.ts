import { and, eq } from "drizzle-orm";
import { columns, db, projects, tasks, workspaces } from "@flowdesk/db";
import { apiError } from "@/lib/api-error";

export async function POST() {
  try {
    let [workspace] = await db.select().from(workspaces).where(eq(workspaces.slug, "acme"));
    if (!workspace) [workspace] = await db.insert(workspaces).values({ name: "Acme Studio", slug: "acme" }).returning();
    let [project] = await db.select().from(projects).where(and(eq(projects.workspaceId, workspace.id), eq(projects.key, "PRD")));
    if (!project) [project] = await db.insert(projects).values({ workspaceId: workspace.id, key: "PRD", name: "Product Sprint" }).returning();

    const existingColumns = await db.select().from(columns).where(eq(columns.projectId, project.id));
    if (existingColumns.length === 0) {
      const inserted = await db.insert(columns).values([
        { workspaceId: workspace.id, projectId: project.id, name: "Backlog", position: 0 },
        { workspaceId: workspace.id, projectId: project.id, name: "In progress", position: 1 },
        { workspaceId: workspace.id, projectId: project.id, name: "Done", position: 2, isDone: 1 },
      ]).returning();
      await db.insert(tasks).values([
        { workspaceId: workspace.id, projectId: project.id, columnId: inserted[0].id, number: 41, title: "Define onboarding checklist", priority: "medium" },
        { workspaceId: workspace.id, projectId: project.id, columnId: inserted[0].id, number: 42, title: "Review workspace permissions", priority: "high" },
        { workspaceId: workspace.id, projectId: project.id, columnId: inserted[1].id, number: 38, title: "Build realtime board sync", priority: "high" },
        { workspaceId: workspace.id, projectId: project.id, columnId: inserted[1].id, number: 39, title: "Polish task drawer", priority: "low" },
        { workspaceId: workspace.id, projectId: project.id, columnId: inserted[2].id, number: 37, title: "Create project shell", priority: "medium" },
      ]);
    }
    return Response.json({ workspaceId: workspace.id, projectId: project.id });
  } catch (error) {
    return apiError("DEMO_SEED_FAILED", "Unable to seed demo.", 503, String(error));
  }
}
