import { Archive } from "@/components/Archive";
import { summaries } from "@/lib/posts";
export const metadata = {
  title: "글 검색",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search/" },
};
export default function Page() {
  return (
    <>
      <h1>
        글 검색<span>.</span>
      </h1>
      <Archive posts={summaries()} mode="search" />
    </>
  );
}
