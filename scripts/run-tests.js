const { inquirySchema } = require("../src/lib/validation");

console.log("==================================================");
console.log("HORIZON DIGITAL — API & VALIDATION TEST SUITE");
console.log("==================================================\n");

let passed = 0;
let failed = 0;

function assert(condition, testName, errorMsg) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passed++;
  } else {
    console.error(`[FAIL] ${testName}: ${errorMsg || "Assertion failed"}`);
    failed++;
  }
}

// Test 1: Valid Contact Data
const validData = {
  name: "Darsh Karnani",
  email: "darshgkarnani@gmail.com",
  phone: "8378964111",
  company: "Horizon HQ",
  service: "Digital Marketing",
  message: "We need a comprehensive marketing and branding strategy for our enterprise.",
  website: "",
};
const res1 = inquirySchema.safeParse(validData);
assert(res1.success, "1. Valid contact submission passes validation");

// Test 2: Invalid Email Format
const invalidEmailData = { ...validData, email: "invalid-email-format" };
const res2 = inquirySchema.safeParse(invalidEmailData);
assert(!res2.success, "2. Invalid email format is rejected");

// Test 3: Missing Required Fields (Empty Name)
const missingNameData = { ...validData, name: " " };
const res3 = inquirySchema.safeParse(missingNameData);
assert(!res3.success, "3. Blank name is rejected");

// Test 4: Missing Required Fields (Short Message)
const shortMsgData = { ...validData, message: "Short" };
const res4 = inquirySchema.safeParse(shortMsgData);
assert(!res4.success, "4. Message under 10 characters is rejected");

// Test 5: Excessive Message Length (>2000 chars)
const excessiveMsgData = { ...validData, message: "a".repeat(2005) };
const res5 = inquirySchema.safeParse(excessiveMsgData);
assert(!res5.success, "5. Excessive message length (>2000 chars) is rejected");

// Test 6: Honeypot Protection (Bot Submission)
const honeypotData = { ...validData, website: "http://spam-bot.com" };
const res6 = inquirySchema.safeParse(honeypotData);
assert(!res6.success, "6. Non-empty honeypot field is rejected");

// Test 7: Invalid Service Selection
const invalidServiceData = { ...validData, service: "NonExistentService" };
const res7 = inquirySchema.safeParse(invalidServiceData);
assert(!res7.success, "7. Unlisted service selection is rejected");

console.log("\n--------------------------------------------------");
console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log("--------------------------------------------------");

if (failed > 0) {
  process.exit(1);
} else {
  console.log("All inquiry validation tests passed successfully!\n");
}
