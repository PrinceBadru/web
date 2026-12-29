import { eq } from "drizzle-orm";
import { db, notifications } from "@flowdesk/db";
import { apiError } from "@/lib/api-error";

export async function PATCH(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const [item] = await db.update(notifications).set({ readAt: new Date() }).where(eq(notifications.id, id)).returning();
  if (!item) return apiError("NOTIFICATION_NOT_FOUND", "Notification not found.", 404);
  return Response.json(item);
}
