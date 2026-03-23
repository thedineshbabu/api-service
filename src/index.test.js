import { describe, it } from "node:test";
import assert from "node:assert";
import { users } from "./index.js";

describe("users store", () => {
  it("starts with three users", () => {
    assert.strictEqual(users.length, 3);
  });
});
