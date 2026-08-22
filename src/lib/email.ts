import nodemailer from "nodemailer";
import { InquiryRecord } from "./db";

export async function sendInquiryNotification(inquiry: InquiryRecord): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
  const host = process.env.EMAIL_HOST;
  const port = parseInt(process.env.EMAIL_PORT || "465", 10);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  // Resolve sender address: prefer EMAIL_FROM, fallback to user (if contains @), else onboarding@resend.dev
  const fromAddress =
    process.env.EMAIL_FROM ||
    (user && user.includes("@") ? user : "onboarding@resend.dev");

  // If email credentials are not fully configured in environment, log warning and gracefully return
  if (!host || !user || !pass || !adminEmail) {
    console.warn(
      "[Email Service] Email credentials (EMAIL_HOST, EMAIL_USER, EMAIL_PASSWORD, ADMIN_EMAIL) not fully set. Skipping SMTP dispatch."
    );
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  const submittedAt = new Date(inquiry.created_at || Date.now()).toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "medium",
  });

  const companyDisplay =
    inquiry.company && inquiry.company.trim().length > 0
      ? inquiry.company.trim()
      : "Not provided";

  const subject = `New Horizon Digital Enquiry — ${inquiry.service}`;

  const textBody = `HORIZON DIGITAL
New Client Enquiry

Enquiry ID:
#${inquiry.id}

Name:
${inquiry.name}

Email:
${inquiry.email}

Phone:
${inquiry.phone}

Company:
${companyDisplay}

Service Required:
${inquiry.service}

Project Overview & Goals:
${inquiry.message}

Submitted:
${submittedAt}

---
View and manage this enquiry in the Horizon Digital CRM:
${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin
`;

  const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #FAF8F5; color: #121312; padding: 24px 12px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E5E0D8; border-radius: 4px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
    
    <!-- Header Banner -->
    <div style="background-color: #0E3B2E; padding: 28px 32px; border-bottom: 3px solid #08231B;">
      <h1 style="color: #ffffff; font-size: 20px; font-weight: 700; letter-spacing: 0.5px; margin: 0; text-transform: uppercase;">HORIZON DIGITAL</h1>
      <p style="color: #A3BFB6; font-size: 13px; margin: 6px 0 0 0; font-weight: 400;">New Client Enquiry &mdash; Reference #${inquiry.id}</p>
    </div>

    <!-- Main Content Container -->
    <div style="padding: 32px;">
      
      <p style="font-size: 15px; line-height: 1.5; margin: 0 0 24px 0; color: #121312;">
        A new strategic inquiry was submitted through the website contact form.
      </p>

      <!-- Enquiry Metadata Table -->
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 28px;">
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59; width: 160px;">Enquiry ID:</td>
          <td style="padding: 12px 0; color: #0E3B2E; font-weight: 700; font-family: monospace; font-size: 15px;">#${inquiry.id}</td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Name:</td>
          <td style="padding: 12px 0; color: #121312; font-weight: 600;">${inquiry.name}</td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Email:</td>
          <td style="padding: 12px 0;"><a href="mailto:${inquiry.email}" style="color: #0E3B2E; text-decoration: none; font-weight: 500;">${inquiry.email}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Phone:</td>
          <td style="padding: 12px 0;"><a href="tel:${inquiry.phone}" style="color: #0E3B2E; text-decoration: none; font-weight: 500;">${inquiry.phone}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Company:</td>
          <td style="padding: 12px 0; color: #121312;">${companyDisplay}</td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Service Required:</td>
          <td style="padding: 12px 0; color: #0E3B2E; font-weight: 700;">${inquiry.service}</td>
        </tr>
        <tr style="border-bottom: 1px solid #EFECE6;">
          <td style="padding: 12px 0; font-weight: 600; color: #615E59;">Submitted:</td>
          <td style="padding: 12px 0; color: #615E59;">${submittedAt}</td>
        </tr>
      </table>

      <!-- Project Overview & Message Box -->
      <div style="background-color: #FAF8F5; border: 1px solid #E5E0D8; border-left: 4px solid #0E3B2E; padding: 20px; border-radius: 2px; margin-bottom: 28px;">
        <strong style="display: block; font-size: 12px; color: #0E3B2E; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px; font-weight: 700;">Project Overview &amp; Goals:</strong>
        <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #121312; white-space: pre-wrap;">${inquiry.message}</p>
      </div>

      <!-- Action Button -->
      <div style="text-align: center; margin-bottom: 12px;">
        <a href="${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin" style="display: inline-block; background-color: #0E3B2E; color: #ffffff; text-decoration: none; padding: 12px 28px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; border-radius: 2px;">
          Open Admin Dashboard &rarr;
        </a>
      </div>

    </div>

    <!-- Footer -->
    <div style="background-color: #FAF8F5; font-size: 12px; color: #8C877E; text-align: center; border-top: 1px solid #EFECE6; padding: 18px 24px;">
      This email was generated automatically by Horizon Digital. Manage status and follow-ups in the CRM dashboard.
    </div>

  </div>
</body>
</html>
`;

  try {
    const info = await transporter.sendMail({
      from: `"Horizon Digital" <${fromAddress}>`,
      to: adminEmail,
      replyTo: inquiry.email,
      subject,
      text: textBody,
      html: htmlBody,
    });
    console.log(
      `[Email Service] Notification for enquiry #${inquiry.id} (${inquiry.service}) delivered successfully to ${adminEmail}. MessageID: ${info.messageId || info.response}`
    );
    return true;
  } catch (error) {
    console.error(
      `[Email Service] Failed to send email notification for enquiry #${inquiry.id}:`,
      error
    );
    // Return false instead of rethrowing so caller knows inquiry is still saved in DB
    return false;
  }
}
