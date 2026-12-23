import { Archive } from "@/components/Archive";
import { summaries } from "@/lib/posts";
export const metadata = {
  title: "전체 글",
  alternates: { canonical: "/posts/" },
};
export default function Page() {
  return (
    <>
      <h1>
        전체 글<span>.</span>
      </h1>
      <Archive posts={summaries()} mode="posts" />
    </>
  );
}
