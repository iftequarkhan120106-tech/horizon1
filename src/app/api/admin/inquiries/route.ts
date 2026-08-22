import { NextRequest, NextResponse } from "next/server";
import { validateAdminRequest } from "@/lib/auth";
import { getInquiries, getInquiryStats } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  // 1. Validate Authentication
  const auth = validateAdminRequest(req);
  if (!auth.authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Please login as admin." },
      { status: 401 }
    );
  }

  // 2. Database Connection Guard
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      {
        success: false,
        error: "DATABASE_URL is not configured in environment.",
      },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || undefined;
    const status = searchParams.get("status") || undefined;
    const sort = (searchParams.get("sort") as "newest" | "oldest") || "newest";
    const limit = parseInt(searchParams.get("limit") || "100", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);

    const [inquiriesResult, stats] = await Promise.all([
      getInquiries({ search, status, sort, limit, offset }),
      getInquiryStats(),
    ]);

    return NextResponse.json({
      success: true,
      inquiries: inquiriesResult.inquiries,
      total: inquiriesResult.total,
      stats,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[Admin API Inquiries Error]:", err.message || err);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load enquiries from database.",
      },
      { status: 500 }
    );
  }
}
