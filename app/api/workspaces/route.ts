import { db, workspaces } from "@flowdesk/db";
import { desc } from "drizzle-orm";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

export async function GET() {
  try {
    const items = await db.select().from(workspaces).orderBy(desc(workspaces.createdAt));
    return Response.json({ items });
  } catch {
    return apiError("WORKSPACES_UNAVAILABLE", "Unable to list workspaces.", 503);
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = z.object({ name: z.string().trim().min(2).max(80), slug: z.string().trim().regex(/^[a-z0-9-]+$/).max(80) }).safeParse(body);
  if (!parsed.success) return apiError("INVALID_WORKSPACE", "Invalid workspace payload.", 400, parsed.error.flatten());

  try {
    const [workspace] = await db.insert(workspaces).values(parsed.data).returning();
    return Response.json(workspace, { status: 201 });
  } catch {
    return apiError("WORKSPACE_CREATE_FAILED", "Unable to create workspace.", 409);
  }
}
