import Link from "next/link";
import PageHero from "@/components/PageHero";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { DRAFT_PAGES_ENABLED } from "@/lib/featureFlags";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import VideoEmbed from "@/components/VideoEmbed";
import { getLatestVideos, YOUTUBE_CHANNEL_URL } from "@/lib/youtube";

export const metadata = buildMetadata({
  title: "Free UPSC & KPSC Study Resources | NCERT Booklist, PYQs & Syllabus",
  absoluteTitle: true,
  description:
    "Free UPSC and KPSC resources from IAS Winnishers, Bengaluru: a prioritized NCERT booklist, subject-wise PYQs and a one-page UPSC syllabus map. Download now.",
  keywords: [
    "UPSC NCERT booklist",
    "UPSC previous year questions subject wise",
    "UPSC syllabus map",
    "KPSC KAS study resources",
    "UPSC study material Bengaluru",
    "IAS Winnishers resources",
  ],
  path: "/resources",
});

const RESOURCES = [
  {
    slug: "ncert-booklist",
    title: "NCERT Booklist, Prioritized",
    body: "The exact NCERTs to read, and the order to read them in, for every GS subject. No more guessing where to start.",
    why: "Most aspirants lose their first months on the wrong books. This tells you what to read first and what can wait.",
    pairsWith: { label: "Foundation to Winning Finish Program", href: "/programs#foundation-to-finish" },
    pairsNote: "Your coach turns the booklist into a weekly reading plan.",
    file: "/resources/ncert-booklist.pdf",
  },
  {
    slug: "syllabus-map",
    title: "One-Page UPSC Syllabus Map",
    body: "The entire GS syllabus laid out visually on a single page you can keep in front of you.",
    why: "Seeing the whole syllabus at once helps you link topics, avoid gaps and decide what deserves your time.",
    pairsWith: { label: "Foundation to Winning Finish Program", href: "/programs#foundation-to-finish" },
    pairsNote: "Your coach builds your personalised study plan around it.",
    file: "/resources/syllabus-map.pdf",
  },
];

// 5 years of UPSC Prelims GS1 questions, split by subject so you can
// download just the one you're currently revising instead of one giant file.
const SUBJECT_PYQS = [
  { slug: "history", title: "History", file: "/resources/pyq-history.pdf" },
  { slug: "geography", title: "Geography", file: "/resources/pyq-geography.pdf" },
  { slug: "polity", title: "Polity", file: "/resources/pyq-polity.pdf" },
  { slug: "economy", title: "Economy", file: "/resources/pyq-economy.pdf" },
  { slug: "environment-ecology", title: "Environment & Ecology", file: "/resources/pyq-environment-ecology.pdf" },
  { slug: "science-technology", title: "Science & Technology", file: "/resources/pyq-science-technology.pdf" },
];

export default async function ResourcesPage() {
  const videos = await getLatestVideos(3);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Resources", path: "/resources" }])} />
      <PageHero
        center
        eyebrow="Take Your Next Step"
        title="Tools to help you get moving today"
        description="A prioritized NCERT booklist, a one-page syllabus map and 5 years of subject-wise PYQs from IAS Winnishers, Bengaluru, built to help you make progress right now, whether or not you ever join us."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[820px] gap-6 md:grid-cols-2">
          {RESOURCES.map((r) => (
            <div key={r.title} className="flex flex-col gap-3.5 rounded-lg2 border border-line bg-white p-8">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-coral">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold">{r.title}</h3>
              <p className="text-sm text-ink-2">{r.body}</p>
              <div className="flex-1 rounded-md2 bg-paper px-4 py-3.5 text-[13.5px] text-ink-2">
                <strong className="block text-ink">Why you need it</strong>
                {r.why}
              </div>
              <p className="text-[13.5px] text-ink-2">
                <strong className="text-ink">Pairs with: </strong>
                <Link href={r.pairsWith.href} className="font-semibold text-coral-dark hover:underline">{r.pairsWith.label}</Link>.{" "}
                {r.pairsNote}
              </p>
              <LeadForm source={`resources-${r.slug}`} downloadUrl={r.file} buttonLabel="Get it now" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper-2 px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="eyebrow justify-center">5 Years of PYQs</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
              UPSC GS1 questions, by subject
            </h2>
            <p className="mt-3.5 text-ink-2">
              The last 5 years of Prelims General Studies questions, split by
              subject. Download just the one you&apos;re revising right now.
            </p>
          </div>
          <ol className="mx-auto mt-8 grid max-w-[900px] gap-4 text-left sm:grid-cols-3">
            {[
              { t: "Attempt it timed", b: "Solve a subject set against the clock before you look at any answers." },
              { t: "Study the pattern", b: "Note which topics and question styles keep coming back, year after year." },
              { t: "Build your revision list", b: "Turn every miss into a topic to revise, ideally with your coach." },
            ].map((st, i) => (
              <li key={st.t} className="rounded-md2 border border-line bg-white p-5 text-[14px] text-ink-2">
                <span className="mb-1 block font-display text-[13px] font-semibold text-coral-dark">Step {i + 1}</span>
                <strong className="block text-ink">{st.t}</strong>
                {st.b}
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECT_PYQS.map((s) => (
              <div key={s.slug} className="flex flex-col gap-3 rounded-lg2 border border-line bg-white p-7">
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-2xl bg-coral">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <p className="text-[13.5px] text-ink-2">See how UPSC asks {s.title} questions and which themes repeat.</p>
                <LeadForm source={`resources-pyq-${s.slug}`} downloadUrl={s.file} buttonLabel="Get it now" />
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[640px] text-center text-[14.5px] text-ink-2">
            Want these turned into a scored test routine with error analysis? See the{" "}
            <Link href="/programs/prelims-mastery" className="font-semibold text-coral-dark hover:underline">Prelims Mastery Program</Link>.
          </p>
        </div>
      </section>

      {videos.length > 0 && (
        <section className="bg-paper-2 px-6 py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="mx-auto max-w-[680px] text-center">
              <span className="eyebrow justify-center">From Our Channel</span>
              <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
                Videos to help you along the way
              </h2>
              <p className="mt-3.5 text-ink-2">
                A few recent uploads from our YouTube channel, useful on
                their own, whether or not you ever join us.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {videos.map((v) => (
                <div key={v.videoId} className="flex flex-col gap-3">
                  <VideoEmbed videoId={v.videoId} title={v.title} />
                  <h3 className="font-display text-[15px] font-semibold leading-snug">{v.title}</h3>
                </div>
              ))}
            </div>
            <div className="mt-9 text-center">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Explore More on YouTube
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="bg-ink px-6 py-16">
        <div className="mx-auto max-w-[720px] text-center">
          <span className="eyebrow justify-center text-marigold">Not Sure What&apos;s Next?</span>
          <h2 className="mt-3.5 font-display text-2xl font-semibold text-white md:text-[30px]">
            Get a clear picture of where you actually stand
          </h2>
          <p className="mt-3.5 text-[16.5px] text-white/70">
            Downloads are a good start, but they can only tell you so much. A
            career counselling conversation looks at your specific background,
            timeline, and options (UPSC and beyond).
          </p>
          <Link href="/career-counselling" className="btn mt-7 bg-marigold text-ink hover:bg-marigold-dark">
            Start Your Career Counselling Conversation
          </Link>
        </div>
      </section>

      {DRAFT_PAGES_ENABLED && (
        <section className="bg-paper-2 px-6 py-16">
          <div className="mx-auto max-w-[1200px] text-center">
            <span className="eyebrow justify-center">More to Explore</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">Prefer to read first?</h2>
            <p className="mt-3.5 text-ink-2">The blog covers strategy, answer writing, and staying steady through a multi-year UPSC journey.</p>
            <Link href="/blog" className="btn btn-ghost mt-7">Read the Blog</Link>
          </div>
        </section>
      )}
    </>
  );
}
