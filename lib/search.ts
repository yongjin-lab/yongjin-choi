export const categories = [
  "AI",
  "Security",
  "Engineering",
  "Experiments",
  "Essays",
  "Notes",
] as const;
export type Category = (typeof categories)[number];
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
        [p.title, p.description, p.category, ...p.tags]
          .join(" ")
          .normalize()
          .toLowerCase()
          .includes(t),
      ),
  );
}
