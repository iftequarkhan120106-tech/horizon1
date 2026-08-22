import { NextRequest, NextResponse } from "next/server";
import { validateAdminRequest } from "@/lib/auth";
import {
  getInquiryById,
  updateInquiryStatus,
  deleteInquiry,
  InquiryStatus,
} from "@/lib/db";

const VALID_STATUSES: InquiryStatus[] = ["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED"];

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  const auth = validateAdminRequest(req);
  if (!auth.authenticated) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const inquiry = await getInquiryById(id);

    if (!inquiry) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, inquiry });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[Admin API GET Inquiry Error]:", err.message || err);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve enquiry." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const auth = validateAdminRequest(req);
  if (!auth.authenticated) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();
    const { status } = body;

    if (!status || !VALID_STATUSES.includes(status as InquiryStatus)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const updated = await updateInquiryStatus(id, status as InquiryStatus);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found or could not be updated." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Enquiry status changed to ${status}`,
      inquiry: updated,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[Admin API PATCH Inquiry Error]:", err.message || err);
    return NextResponse.json(
      { success: false, error: "Failed to update enquiry status." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const auth = validateAdminRequest(req);
  if (!auth.authenticated) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const deleted = await deleteInquiry(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found or could not be deleted." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry deleted successfully.",
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[Admin API DELETE Inquiry Error]:", err.message || err);
    return NextResponse.json(
      { success: false, error: "Failed to delete enquiry." },
      { status: 500 }
    );
  }
}
