import { Archive } from "@/components/Archive";
import { summaries } from "@/lib/posts";
export const metadata = {
  title: "Posts",
  alternates: { canonical: "/posts/" },
};
export default function Page() {
  return (
    <>
      <h1>
        Posts<span>.</span>
      </h1>
      <Archive posts={summaries()} mode="posts" />
    </>
  );
}
