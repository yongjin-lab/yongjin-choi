import Projects from "@/components/Projects";
export const metadata = {
  title: "Projects",
  alternates: { canonical: "/projects/" },
};
export default function Page() {
  return <Projects full />;
}
