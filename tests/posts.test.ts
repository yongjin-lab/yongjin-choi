import test from "node:test";
import assert from "node:assert/strict";
import { getPosts, validate, getPost } from "../lib/posts";
test("archive", () => {
  const a = getPosts();
  assert(a.length > 0);
  for (const slug of [
    "agents",
    "compression",
    "localhost",
    "static",
    "tempo",
    "tokens",
  ])
    assert.equal(getPost(slug), undefined);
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
test("초안 제외 및 공개 상태 누락 차단", () => {
  const p = getPosts()[0];
  assert.deepEqual(validate([{ ...p, status: "draft" }]), []);
  assert.throws(() => validate([{ ...p, status: undefined } as any]));
  assert.throws(() => validate([{ ...p, tags: [] }]));
  assert.equal(validate([{ ...p, sample: false }]).length, 1);
});
