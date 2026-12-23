export const categories = [
  "AI",
  "Security",
  "Engineering",
  "Experiments",
  "Essays",
  "Notes",
] as const;
export type Category = (typeof categories)[number];
export const categoryLabels: Record<Category, string> = {
  AI: "인공지능",
  Security: "보안",
  Engineering: "개발",
  Experiments: "실험",
  Essays: "에세이",
  Notes: "메모",
};
export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  category: Category;
  tags: string[];
  description: string;
  sample: boolean;
};
export function searchPosts(
  posts: PostSummary[],
  query: string,
  category?: Category,
) {
  const terms = query.normalize().toLowerCase().trim().split(/\s+/);
  return posts.filter(
    (p) =>
      (!category || category === p.category) &&
      terms.every((t) =>
        [
          p.title,
          p.description,
          p.category,
          categoryLabels[p.category],
          ...p.tags,
        ]
          .join(" ")
          .normalize()
          .toLowerCase()
          .includes(t),
      ),
  );
}
