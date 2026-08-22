import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { insertInquiry } from "@/lib/db";
import { sendInquiryNotification } from "@/lib/email";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 10 * 1024; // 10 KB request size limit

export async function POST(req: NextRequest) {
  try {
    // 1. Request Size Protection
    const contentLength = req.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_REQUEST_BYTES) {
      console.warn("[Inquiry API] Request payload exceeded 10KB size limit.");
      return NextResponse.json(
        {
          success: false,
          error: "Payload exceeds 10KB size limit.",
          devError: "Payload size too large (max 10KB).",
        },
        { status: 413 }
      );
    }

    // 2. Client IP & Rate Limiting (5 submissions per minute per IP)
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const rateCheck = checkRateLimit(ip, 5, 60 * 1000);
    if (!rateCheck.success) {
      console.warn(`[Inquiry API] Rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        {
          success: false,
          error: "Too many submission attempts. Please try again in a minute.",
          devError: "IP rate limit reached (5 attempts/min).",
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil(rateCheck.reset - Date.now() / 1000).toString(),
          },
        }
      );
    }

    // 3. Body Parsing
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      console.error("[Inquiry API] Failed to parse request JSON.");
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON format in request body.",
          devError: "Request body is not valid JSON.",
        },
        { status: 400 }
      );
    }

    // 4. Zod Validation & Honeypot Check
    const parseResult = inquirySchema.safeParse(body);
    if (!parseResult.success) {
      const fieldErrors = parseResult.error.flatten().fieldErrors;
      const firstError = parseResult.error.issues[0]?.message || "Invalid input data.";
      console.warn("[Inquiry API] Input validation failed:", fieldErrors);
      return NextResponse.json(
        {
          success: false,
          error: firstError,
          devError: `Validation error: ${firstError}`,
          details: fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // Honeypot anti-spam check
    if (data.website && data.website.trim().length > 0) {
      console.warn("[Inquiry API] Spambot detected via non-empty honeypot field.");
      return NextResponse.json(
        {
          success: true,
          message:
            "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
        },
        { status: 200 }
      );
    }

    // 5. Database Verification & Insertion
    if (!process.env.DATABASE_URL) {
      console.error(
        "[Inquiry API] Configuration error: DATABASE_URL is not defined in environment variables."
      );
      return NextResponse.json(
        {
          success: false,
          error: "Unable to submit your enquiry right now. Please try again shortly.",
          devError:
            "DATABASE_URL is not configured in .env.local. Please provide a PostgreSQL connection URL.",
        },
        { status: 503 }
      );
    }

    let record;
    try {
      record = await insertInquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        service: data.service,
        message: data.message,
      });
      console.log(
        `[Inquiry API] Successfully saved enquiry #${record.id} for "${record.name}" (${record.email}) to PostgreSQL.`
      );
    } catch (dbError: unknown) {
      const err = dbError as { code?: string; message?: string; address?: string; port?: number };
      const errCode = err?.code || "UNKNOWN";
      const errMsg = err?.message || String(dbError);

      if (errCode === "ECONNREFUSED" || errMsg.includes("ECONNREFUSED")) {
        console.error(
          `[Inquiry API] Database connection failed: ECONNREFUSED at 127.0.0.1:5432. PostgreSQL server is offline or unreachable.`
        );
        console.error(
          "[Inquiry API] Tip: Ensure PostgreSQL is running locally or update DATABASE_URL in .env.local with a cloud PostgreSQL connection string (Neon, Supabase, Render, AWS RDS)."
        );
        return NextResponse.json(
          {
            success: false,
            error: "Unable to submit your enquiry right now. Please try again shortly.",
            devError:
              "Database connection failed: ECONNREFUSED at 127.0.0.1:5432. PostgreSQL is not running or DATABASE_URL is unreachable.",
          },
          { status: 503 }
        );
      } else if (errCode === "42P01" || errMsg.includes("does not exist")) {
        console.error(
          `[Inquiry API] Database table 'inquiries' does not exist. Please run migration: npm run db:migrate`
        );
        return NextResponse.json(
          {
            success: false,
            error: "Unable to submit your enquiry right now. Please try again shortly.",
            devError:
              "Database table 'inquiries' does not exist. Please run migration: npm run db:migrate",
          },
          { status: 503 }
        );
      } else if (errCode === "28P01" || errMsg.includes("password authentication failed")) {
        console.error(
          `[Inquiry API] Database authentication failed. Please verify credentials in DATABASE_URL.`
        );
        return NextResponse.json(
          {
            success: false,
            error: "Unable to submit your enquiry right now. Please try again shortly.",
            devError:
              "Database authentication failed. Please check credentials in DATABASE_URL in .env.local.",
          },
          { status: 503 }
        );
      } else {
        console.error(`[Inquiry API] Database query error (${errCode}):`, errMsg);
        return NextResponse.json(
          {
            success: false,
            error: "Unable to submit your enquiry right now. Please try again shortly.",
            devError: `Database query error: ${errMsg}`,
          },
          { status: 500 }
        );
      }
    }

    // 6. Email Notification (Executed ONLY after database insertion succeeds)
    try {
      await sendInquiryNotification(record);
    } catch (emailError: unknown) {
      const eErr = emailError as Error;
      console.warn(
        "[Inquiry API] Background email notification failed (enquiry is safely saved in PostgreSQL):",
        eErr?.message || eErr
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
        id: record.id,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[Inquiry API] Unexpected server error:", err.message || err);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to submit your enquiry right now. Please try again shortly.",
        devError: `Server error: ${err.message || String(error)}`,
      },
      { status: 500 }
    );
  }
}
