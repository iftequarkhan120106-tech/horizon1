import { Pool } from "pg";
import * as fs from "fs";
import * as path from "path";

// Load .env or .env.local if DATABASE_URL is not already in environment
function loadEnv() {
  const envFiles = [".env.local", ".env"];
  for (const envFile of envFiles) {
    const envPath = path.resolve(process.cwd(), envFile);
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf-8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
          const [key, ...values] = trimmed.split("=");
          const val = values.join("=").trim().replace(/^["']|["']$/g, "");
          if (!process.env[key.trim()]) {
            process.env[key.trim()] = val;
          }
        }
      }
    }
  }
}

async function runMigration() {
  loadEnv();

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("❌ ERROR: DATABASE_URL environment variable is not defined.");
    console.error("Please add DATABASE_URL to your .env.local or environment.");
    process.exit(1);
  }

  console.log("🔄 Connecting to PostgreSQL database for migration...");
  const pool = new Pool({
    connectionString: databaseUrl,
    ssl:
      process.env.NODE_ENV === "production" || databaseUrl.includes("sslmode=require")
        ? { rejectUnauthorized: false }
        : false,
    connectionTimeoutMillis: 10000,
  });

  try {
    const migrationFile = path.resolve(process.cwd(), "db/migrations/001_create_inquiries.sql");
    if (!fs.existsSync(migrationFile)) {
      throw new Error(`Migration file not found at ${migrationFile}`);
    }

    const sql = fs.readFileSync(migrationFile, "utf-8");
    console.log("🚀 Executing 001_create_inquiries.sql...");
    await pool.query(sql);

    console.log("✅ Database migration completed successfully!");
  } catch (error) {
    console.error("❌ Database migration failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigration();
