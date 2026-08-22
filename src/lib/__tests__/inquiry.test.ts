import { inquirySchema } from "../validation";
import {
  createSignedSessionToken,
  verifySessionToken,
  verifyAdminCredentials,
} from "../auth";

function runTests() {
  console.log("Starting Horizon Digital Full-Stack Unit Tests...\n");
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, errorMsg?: string) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName}: ${errorMsg || "Assertion failed"}`);
      failed++;
    }
  }

  // --- VALIDATION TESTS ---
  // Test 1: Valid Contact Data
  const validData = {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    company: "Sharma Enterprises",
    service: "Digital Marketing" as const,
    message: "We need a comprehensive marketing and branding strategy for our enterprise.",
    website: "",
  };
  const res1 = inquirySchema.safeParse(validData);
  assert(res1.success, "1. Valid contact data passes validation");

  // Test 2: Invalid Email Format
  const invalidEmailData = { ...validData, email: "invalid-email-format" };
  const res2 = inquirySchema.safeParse(invalidEmailData);
  assert(!res2.success, "2. Invalid email format fails validation");

  // Test 3: Missing Required Fields (Empty Name)
  const missingNameData = { ...validData, name: " " };
  const res3 = inquirySchema.safeParse(missingNameData);
  assert(!res3.success, "3. Missing name fails validation");

  // Test 4: Missing Required Fields (Short Message)
  const shortMessageData = { ...validData, message: "Short" };
  const res4 = inquirySchema.safeParse(shortMessageData);
  assert(!res4.success, "4. Short message (<10 chars) fails validation");

  // Test 5: Excessive Message Length (>5000 chars)
  const excessiveMsgData = { ...validData, message: "a".repeat(5005) };
  const res5 = inquirySchema.safeParse(excessiveMsgData);
  assert(!res5.success, "5. Excessive message length (>5000 chars) fails validation");

  // Test 6: Honeypot Triggered (Website field non-empty)
  const honeypotData = { ...validData, website: "http://spam-bot.com" };
  const res6 = inquirySchema.safeParse(honeypotData);
  assert(!res6.success, "6. Non-empty honeypot field fails validation");

  // Test 7: Invalid Service Selection
  const invalidServiceData = {
    ...validData,
    service: "NonExistentService" as unknown as "Digital Marketing",
  };
  const res7 = inquirySchema.safeParse(invalidServiceData);
  assert(!res7.success, "7. Invalid service option fails validation");

  // --- AUTHENTICATION & SECURITY TESTS ---
  // Test 8: Admin Credentials Verification
  const validCreds = verifyAdminCredentials(
    process.env.ADMIN_EMAIL || "admin@horizondigital.hq",
    process.env.ADMIN_PASSWORD || "Horizon@2026!"
  );
  assert(validCreds, "8. Valid admin credentials pass verification");

  // Test 9: Invalid Admin Credentials Rejection
  const invalidCreds = verifyAdminCredentials("admin@horizondigital.hq", "WrongPassword123");
  assert(!invalidCreds, "9. Invalid admin password is safely rejected");

  // Test 10: Session Token Generation and Verification
  const token = createSignedSessionToken("admin@horizondigital.hq");
  const verified = verifySessionToken(token);
  assert(
    Boolean(verified && verified.email === "admin@horizondigital.hq" && verified.role === "admin"),
    "10. HMAC-SHA256 signed session token verifies successfully"
  );

  // Test 11: Tampered Session Token Rejection
  const tamperedToken = token.slice(0, -5) + "abcde";
  const tamperedVerified = verifySessionToken(tamperedToken);
  assert(!tamperedVerified, "11. Tampered session token is rejected");

  console.log(`\nTest Summary: ${passed} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
