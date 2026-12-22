import test from "node:test";
import assert from "node:assert/strict";
import { getPosts } from "../lib/posts";
import { searchPosts } from "../lib/search";
test("filters", () => {
  const a = getPosts();
  assert.equal(searchPosts(a, "").length, a.length);
  assert(searchPosts(a, "  LOCALhost   포트 ", "Engineering").length);
  assert(!searchPosts(a, "xyzxyzxyz").length);
  assert(!searchPosts(a, "localhost", "Essays").length);
});
