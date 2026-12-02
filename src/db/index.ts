import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * 앱 런타임 DB 연결. 서버리스 환경이므로 Supabase "Transaction pooler"(6543) 주소를 쓰고,
 * pooler는 prepared statement를 지원하지 않아 prepare: false 로 둔다.
 */
const connectionString = process.env.DATABASE_URL;

const client = connectionString ? postgres(connectionString, { prepare: false, max: 5 }) : null;

export const db = client ? drizzle(client, { schema }) : null;
export { schema };
