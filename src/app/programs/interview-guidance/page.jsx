import ProgramDetail from "@/components/ProgramDetail";
import { getFeaturedProgram } from "@/content/featured-programs";
import { buildMetadata } from "@/lib/seo";

const program = getFeaturedProgram("interview-guidance");

export const metadata = buildMetadata({
  title: program.seoTitle,
  description: program.seoDescription,
  path: program.path,
});

export default function Page() {
  return <ProgramDetail program={program} />;
}
