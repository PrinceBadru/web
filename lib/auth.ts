import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { organization } from "better-auth/plugins";
import { db } from "@flowdesk/db";
import * as schema from "@flowdesk/db";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true },
  plugins: [organization()],
  secret: process.env.BETTER_AUTH_SECRET ?? "development-only-change-this-secret",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
});
