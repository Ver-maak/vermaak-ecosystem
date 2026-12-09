import { test } from "node:test";
import assert from "node:assert/strict";
import { brandLogos } from "./brand-assets";

test("both official logos use publicly accessible immutable addresses on any host", () => {
  assert.equal(brandLogos.positive, "https://vermaak-ecosystem.lovable.app/__l5e/assets-v1/bf6c97a7-e385-43f3-8667-d70d06013b5d/vermaak-logo-positive.png");
  assert.equal(brandLogos.reverse, "https://vermaak-ecosystem.lovable.app/__l5e/assets-v1/6f6b8312-2e23-4a61-851a-7c2e9984cde0/vermaak-logo-reverse.png");
});