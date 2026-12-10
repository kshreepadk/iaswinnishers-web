import { notFound } from "next/navigation";
import { DRAFT_PAGES_ENABLED } from "@/lib/featureFlags";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: "UPSC Quiz: Prelims Practice Questions (Coming Soon)",
  description:
    "A UPSC quiz section from IAS Winnishers is on its way: quick Prelims-style practice questions with explanations. Join the list to be told the day it opens.",
  path: "/quiz",
});

// Draft page: never indexed, even when visible in preview.
export const metadata = { ...baseMetadata, robots: { index: false, follow: false } };

const PLANNED = [
  {
    title: "Prelims-style practice questions",
    body: "Short quizzes across History, Polity, Geography, Economy, Environment and Science & Technology, framed the way UPSC asks them.",
  },
  {
    title: "Explanations, not just answers",
    body: "Every question will come with a clear reason for the right answer and why the other options fall short.",
  },
  {
    title: "Built around your coach",
    body: "Quiz results will feed into the one-to-one review you already have with your coach, so practice leads straight to a plan.",
  },
];

export default function QuizPage() {
  if (!DRAFT_PAGES_ENABLED) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Quiz", path: "/quiz" }])} />
      <PageHero
        crumb="Quiz"
        path="/quiz"
        eyebrow="Practice"
        title="UPSC Quiz: coming soon"
        description="Quick, Prelims-style practice questions with clear explanations. We are putting the finishing touches on it."
      />
      <ComingSoon
        plannedTitle="What to expect"
        planned={PLANNED}
        formTitle="Be first to know"
        formBody="Leave your name and email and we will tell you the day the quiz opens."
        formSource="quiz-waitlist"
        buttonLabel="Notify me"
        related={{
          title: "Start with the basics today",
          body: "Subject-wise previous year questions and a prioritized NCERT booklist are ready to download.",
          href: "/resources",
          label: "Browse Resources",
        }}
      />
    </>
  );
}
