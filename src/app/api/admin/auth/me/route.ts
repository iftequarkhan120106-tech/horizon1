import { NextRequest, NextResponse } from "next/server";
import { validateAdminRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const auth = validateAdminRequest(req);
  if (!auth.authenticated) {
    return NextResponse.json(
      { authenticated: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    email: auth.email,
  });
}
