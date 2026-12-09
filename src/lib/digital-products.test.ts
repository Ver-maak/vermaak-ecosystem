import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalProducts } from "./digital-products";

test("EventSuite is a digital product under Vermaak Digital, not an ecosystem venture", () => {
  const eventSuite = { slug: "eventsuite", show_in_ecosystem: false };
  const offerings = [eventSuite, { slug: "vermaak-academy", show_in_ecosystem: true }];
  assert.deepEqual(digitalProducts(offerings), [eventSuite]);
  assert.equal(digitalProducts(offerings)[0]?.show_in_ecosystem, false);
});