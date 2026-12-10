import { notFound } from "next/navigation";
import { DRAFT_PAGES_ENABLED } from "@/lib/featureFlags";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: "Daily Current Affairs for UPSC (Coming Soon)",
  description:
    "Daily current affairs for UPSC from IAS Winnishers is coming soon: short, exam-focused briefings linked to the static syllabus. Join the list to be told when it starts.",
  path: "/current-affairs",
});

// Draft page: never indexed, even when visible in preview.
export const metadata = { ...baseMetadata, robots: { index: false, follow: false } };

const PLANNED = [
  {
    title: "Short daily briefings",
    body: "A focused read each day covering what could matter for Prelims, Mains and the Essay, without the noise.",
  },
  {
    title: "Linked to the static syllabus",
    body: "Each item will point to the syllabus topic it belongs to, so your notes stay connected and easy to revise.",
  },
  {
    title: "Monthly compilations",
    body: "A month-end roundup to revise from, so daily reading turns into something you can actually use before the exam.",
  },
];

export default function CurrentAffairsPage() {
  if (!DRAFT_PAGES_ENABLED) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Daily Current Affairs", path: "/current-affairs" }])} />
      <PageHero
        crumb="Daily Current Affairs"
        path="/current-affairs"
        eyebrow="Stay Current"
        title="Daily Current Affairs for UPSC: coming soon"
        description="Short, exam-focused briefings linked to the static syllabus. We are getting the first editions ready."
      />
      <ComingSoon
        plannedTitle="What to expect"
        planned={PLANNED}
        formTitle="Get notified at launch"
        formBody="Leave your name and email and we will let you know when the first edition goes live."
        formSource="current-affairs-waitlist"
        buttonLabel="Notify me"
        related={{
          title: "Build the habit now",
          body: "Read our guide to a daily current affairs habit that survives exam pressure.",
          href: "/blog/daily-current-affairs-habit",
          label: "Read the Guide",
        }}
      />
    </>
  );
}
