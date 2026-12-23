import Projects from "@/components/Projects";
export const metadata = {
  title: "프로젝트",
  alternates: { canonical: "/projects/" },
};
export default function Page() {
  return <Projects full />;
}
