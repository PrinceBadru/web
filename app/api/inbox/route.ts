import { and, desc, eq, isNull } from "drizzle-orm";
import { db, notifications } from "@flowdesk/db";

export async function GET(request: Request) {
  const unreadOnly = new URL(request.url).searchParams.get("unread") === "1";
  const conditions = [eq(notifications.userId, "demo-user")];
  if (unreadOnly) conditions.push(isNull(notifications.readAt));
  const items = await db.select().from(notifications).where(and(...conditions)).orderBy(desc(notifications.createdAt));
  return Response.json({ items });
}
