import { eq } from "drizzle-orm";
import { db, tasks } from "@flowdesk/db";
import { z } from "zod";
import { apiError } from "@/lib/api-error";

const allowed = new Set(["image/png", "image/jpeg", "application/pdf", "text/plain"]);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const parsed = z.object({ name: z.string().min(1).max(255), contentType: z.string(), size: z.number().int().positive().max(10 * 1024 * 1024) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError("INVALID_UPLOAD", "Invalid upload.", 400, parsed.error.flatten());
  if (!allowed.has(parsed.data.contentType)) return apiError("UPLOAD_TYPE_NOT_ALLOWED", "File type not allowed.", 415);
  const [task] = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
  if (!task) return apiError("TASK_NOT_FOUND", "Task not found.", 404);
  return Response.json({
    uploadUrl: `https://storage.invalid/presigned/${encodeURIComponent(parsed.data.name)}`,
    downloadUrl: `/api/tasks/${id}/attachments`,
    expiresInSeconds: 900,
  });
}
