import test from "node:test";
import assert from "node:assert/strict";
import { getPosts, validate, getPost } from "../lib/posts";
test("archive", () => {
  const a = getPosts();
  assert.equal(new Set(a.map((p) => p.category)).size, 6);
  assert(a.every((p) => typeof p.sample === "boolean"));
  assert(!getPost("missing"));
  for (const patch of [
    { date: "2026-02-30" },
    { category: "x" },
    { sample: "yes" },
  ])
    assert.throws(() => validate([{ ...a[0], ...patch }] as any));
  assert.throws(() => validate([...a, a[0]]));
});
