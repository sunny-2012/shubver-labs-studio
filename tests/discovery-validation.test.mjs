import assert from "node:assert/strict";
import test from "node:test";

import { validateDiscoveryDetails } from "../src/lib/discovery-validation.ts";

const valid = {
  fullName: "Test Owner",
  businessName: "Test Cafe",
  email: "owner@example.com",
  phone: "+91 98765-43210",
};

test("accepts formatted international numbers and optional WhatsApp", () => {
  assert.equal(validateDiscoveryDetails(valid), null);
  assert.equal(validateDiscoveryDetails({ ...valid, whatsapp: "+1 (415) 555-0123" }), null);
});

test("requires contact details", () => {
  for (const field of Object.keys(valid)) {
    assert.match(validateDiscoveryDetails({ ...valid, [field]: "   " }), /required/);
  }
});

test("rejects malformed email and phone inputs", () => {
  assert.match(validateDiscoveryDetails({ ...valid, email: "owner@invalid" }), /email/);
  assert.match(validateDiscoveryDetails({ ...valid, phone: "not-a-number" }), /phone/);
  assert.match(validateDiscoveryDetails({ ...valid, phone: "12345" }), /phone/);
  assert.match(validateDiscoveryDetails({ ...valid, phone: "0912345678901234" }), /phone/);
  assert.match(validateDiscoveryDetails({ ...valid, whatsapp: "abc" }), /WhatsApp/);
});

test("caps detail field lengths and trims contact fields", () => {
  assert.match(validateDiscoveryDetails({ ...valid, fullName: "a".repeat(121) }), /shorten/);
  assert.equal(validateDiscoveryDetails({ ...valid, email: " owner@example.com " }), null);
});
