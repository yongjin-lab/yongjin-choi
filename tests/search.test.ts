import test from "node:test";
import assert from "node:assert/strict";
import { getPosts } from "../lib/posts";
import { searchPosts } from "../lib/search";
test("filters", () => {
  const a = [
    {
      ...getPosts()[0],
      title: "localhost와 포트",
      category: "Engineering" as const,
    },
  ];
  assert.equal(searchPosts(a, "").length, a.length);
  assert(searchPosts(a, "  LOCALhost   포트 ", "Engineering").length);
  assert(!searchPosts(a, "xyzxyzxyz").length);
  assert(!searchPosts(a, "localhost", "Essays").length);
});
