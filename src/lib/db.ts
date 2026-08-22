import { Pool } from "pg";

export type InquiryStatus = "NEW" | "CONTACTED" | "IN_PROGRESS" | "COMPLETED";

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  message: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface InquiryStats {
  total: number;
  newCount: number;
  contactedCount: number;
  inProgressCount: number;
  completedCount: number;
}

let pool: Pool | null = null;
let isInitialized = false;

export function getDbPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is not defined in environment variables. Database functionality is currently unconfigured."
    );
  }

  if (!pool) {
    const isLocal =
      databaseUrl.includes("localhost") ||
      databaseUrl.includes("127.0.0.1") ||
      databaseUrl.includes("sslmode=disable");

    pool = new Pool({
      connectionString: databaseUrl,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  }

  return pool;
}

/**
 * Initializes table and schema columns automatically if not already created.
 */
export async function initDb(): Promise<void> {
  if (isInitialized) return;

  const db = getDbPool();
  const initSql = `
    CREATE TABLE IF NOT EXISTS inquiries (
      id BIGSERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      company VARCHAR(100),
      service VARCHAR(50) NOT NULL,
      message TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'NEW',
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'NEW';
    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;

    CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_email ON inquiries(email);
    CREATE INDEX IF NOT EXISTS idx_inquiries_phone ON inquiries(phone);
  `;

  try {
    await db.query(initSql);
    isInitialized = true;
  } catch (error: unknown) {
    const err = error as { code?: string; message?: string };
    if (err?.code === "ECONNREFUSED" || err?.message?.includes("ECONNREFUSED")) {
      throw error; // Let caller catch connection error cleanly
    }
    // Ignore duplicate relation / column already exists errors
    isInitialized = true;
  }
}

/**
 * Insert a new inquiry into PostgreSQL
 */
export async function insertInquiry(data: {
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  service: string;
  message: string;
}): Promise<InquiryRecord> {
  await initDb();
  const db = getDbPool();

  const query = `
    INSERT INTO inquiries (name, email, phone, company, service, message, status, created_at, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, 'NEW', NOW(), NOW())
    RETURNING id, name, email, phone, company, service, message, status, created_at, updated_at;
  `;

  const values = [
    data.name.trim(),
    data.email.trim().toLowerCase(),
    data.phone.trim(),
    data.company ? data.company.trim() : null,
    data.service.trim(),
    data.message.trim(),
  ];

  const result = await db.query(query, values);
  return result.rows[0];
}

/**
 * Get filtered, searched, and sorted inquiries
 */
export async function getInquiries(options: {
  search?: string;
  status?: string;
  sort?: "newest" | "oldest";
  limit?: number;
  offset?: number;
} = {}): Promise<{ inquiries: InquiryRecord[]; total: number }> {
  await initDb();
  const db = getDbPool();

  const conditions: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  if (options.status && options.status !== "ALL") {
    conditions.push(`status = $${paramIndex++}`);
    values.push(options.status.toUpperCase());
  }

  if (options.search && options.search.trim()) {
    const term = `%${options.search.trim()}%`;
    conditions.push(
      `(name ILIKE $${paramIndex} OR email ILIKE $${paramIndex} OR phone ILIKE $${paramIndex} OR company ILIKE $${paramIndex} OR service ILIKE $${paramIndex})`
    );
    values.push(term);
    paramIndex++;
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sortDirection = options.sort === "oldest" ? "ASC" : "DESC";

  // Count total matching
  const countQuery = `SELECT COUNT(*) as count FROM inquiries ${whereClause};`;
  const countRes = await db.query(countQuery, values);
  const total = parseInt(countRes.rows[0]?.count || "0", 10);

  // Fetch paginated inquiries
  const limit = options.limit || 100;
  const offset = options.offset || 0;

  const dataQuery = `
    SELECT id, name, email, phone, company, service, message, status, created_at, updated_at
    FROM inquiries
    ${whereClause}
    ORDER BY created_at ${sortDirection}
    LIMIT $${paramIndex++} OFFSET $${paramIndex++};
  `;

  const dataValues = [...values, limit, offset];
  const result = await db.query(dataQuery, dataValues);

  return {
    inquiries: result.rows,
    total,
  };
}

/**
 * Get inquiry overview metric counts
 */
export async function getInquiryStats(): Promise<InquiryStats> {
  await initDb();
  const db = getDbPool();

  const query = `
    SELECT
      COUNT(*) AS total,
      COUNT(*) FILTER (WHERE status = 'NEW') AS new_count,
      COUNT(*) FILTER (WHERE status = 'CONTACTED') AS contacted_count,
      COUNT(*) FILTER (WHERE status = 'IN_PROGRESS') AS in_progress_count,
      COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed_count
    FROM inquiries;
  `;

  const result = await db.query(query);
  const row = result.rows[0];

  return {
    total: parseInt(row?.total || "0", 10),
    newCount: parseInt(row?.new_count || "0", 10),
    contactedCount: parseInt(row?.contacted_count || "0", 10),
    inProgressCount: parseInt(row?.in_progress_count || "0", 10),
    completedCount: parseInt(row?.completed_count || "0", 10),
  };
}

/**
 * Get a single inquiry by ID
 */
export async function getInquiryById(id: string | number): Promise<InquiryRecord | null> {
  await initDb();
  const db = getDbPool();

  const query = `
    SELECT id, name, email, phone, company, service, message, status, created_at, updated_at
    FROM inquiries
    WHERE id = $1;
  `;

  const result = await db.query(query, [id]);
  return result.rows[0] || null;
}

/**
 * Update the status of an inquiry
 */
export async function updateInquiryStatus(
  id: string | number,
  status: InquiryStatus
): Promise<InquiryRecord | null> {
  await initDb();
  const db = getDbPool();

  const query = `
    UPDATE inquiries
    SET status = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING id, name, email, phone, company, service, message, status, created_at, updated_at;
  `;

  const result = await db.query(query, [status, id]);
  return result.rows[0] || null;
}

/**
 * Delete an inquiry by ID
 */
export async function deleteInquiry(id: string | number): Promise<boolean> {
  await initDb();
  const db = getDbPool();

  const query = `DELETE FROM inquiries WHERE id = $1;`;
  const result = await db.query(query, [id]);
  return (result.rowCount ?? 0) > 0;
}
