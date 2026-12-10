import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (!connectionString) {
    return null;
  }
  if (!dbInstance) {
    const client = postgres(connectionString, {
      max: 5,
      idle_timeout: 20,
      connect_timeout: 5,
    });
    dbInstance = drizzle(client, { schema });
  }
  return dbInstance;
}
