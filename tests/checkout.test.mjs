import assert from "node:assert/strict";
import { formatCPF, validateCheckoutInput } from "../scripts/gateway/juntoSeFazMock.js";

assert.equal(formatCPF("12345678901"), "123.456.789-01");

const invalid = validateCheckoutInput({
  buyerName: "A",
  buyerEmail: "email-invalido",
  buyerDocument: "123",
});
assert.equal(invalid.valid, false);
assert.ok(invalid.errors.buyerName);
assert.ok(invalid.errors.buyerEmail);
assert.ok(invalid.errors.buyerDocument);

const valid = validateCheckoutInput({
  buyerName: "Brenda Prodossimo",
  buyerEmail: "brenda@exemplo.com",
  buyerDocument: "123.456.789-01",
});
assert.equal(valid.valid, true);

console.log("checkout.test.mjs: OK");