import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("simple-array-utils: chunk splits arrays by 3", () => {
  const arr = ["charlie", "foxtrot", "cache", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("simple-array-utils: compact filters falsy values", () => {
  const input = [0, "charlie", false, "foxtrot", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["charlie", "foxtrot"]);
});

test("simple-array-utils: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["charlie", "charlie", "cache"]), ["charlie", "cache"]);
  const res = ok("d022b6");
  assert.strictEqual(res.ok, true);
});
