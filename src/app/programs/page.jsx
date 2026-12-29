import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { mentorship } from "@/content/featured-programs";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";

export const metadata = buildMetadata({
  title: "UPSC & KPSC Coaching Programs in Bengaluru",
  description:
    "One-on-one UPSC and KPSC KAS coaching at Chandra Layout, Bengaluru: CSAT aptitude, Prelims and Mains test series, answer evaluation and mock interviews.",
  keywords: [
    "UPSC coaching programs Bengaluru",
    "KPSC KAS coaching Bengaluru",
    "CSAT coaching Bengaluru",
    "UPSC Mains answer writing",
    "UPSC interview guidance",
    "UPSC test series Bengaluru",
    "UPSC mock interview Bengaluru",
    "UPSC coaching Chandra Layout",
  ],
  path: "/programs",
});

// One entry per program. Drives the ItemList and Course structured data below.
const PROGRAM_LIST = [
  { id: "foundation-to-finish", name: "Foundation to Winning Finish Program", description: "An 18-22 month one-on-one journey from your first NCERT to your final interview, covering Prelims, CSAT, Mains and Interview for UPSC, with KPSC KAS preparation mapped into the plan." },
  { id: "reassess-restart", name: "Reassess & Restart Program", description: "A structured reset for repeat UPSC and KPSC KAS attempts: an honest review of your last attempt and a fresh plan from where you are." },
  { id: "prelims-mastery", name: "Prelims Mastery Program", description: "Prelims test series with timed full-length mock tests, topic-wise error analysis, and CSAT aptitude and logical reasoning practice for Paper II.", url: "https://iaswinnishers.com/programs/prelims-mastery" },
  { id: "mains-mastery", name: "Mains Mastery Program", description: "Weekly answer writing and a Mains test series across GS I-IV, Essay and optional subjects, with structured feedback after every submission." },
  { id: "geography", name: "Geography Made Easy Program", description: "A map-first seasonal program covering Physical, Indian and World Geography." },
  { id: "economy", name: "Economy Made Easy Program", description: "A seasonal program explaining the Budget, Economic Survey, monetary policy and growth indicators in plain language." },
  { id: "current-affairs", name: "Current Affairs Made Easy Program", description: "Seasonal current affairs briefings and compilations linked to the static syllabus." },
  { id: "interview", name: "Interview Guidance Program", description: "One-on-one DAF review, mock interviews with personalised feedback and confidence coaching for the UPSC Personality Test.", url: "https://iaswinnishers.com/programs/interview-guidance" },
];

const coursesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "UPSC and KPSC coaching programs at IAS Winnishers",
      itemListElement: PROGRAM_LIST.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        url: `https://iaswinnishers.com/programs#${c.id}`,
      })),
    },
    ...PROGRAM_LIST.map((c) => ({
      "@type": "Course",
      "@id": `https://iaswinnishers.com/programs#${c.id}`,
      name: c.name,
      description: c.description,
      url: c.url || `https://iaswinnishers.com/programs#${c.id}`,
      inLanguage: "en-IN",
      provider: { "@id": "https://iaswinnishers.com/#organization" },
    })),
  ],
};

function ProgramSection({ id, reverse, bg, eyebrow, title, description, bullets, side, detailsHref, detailsLabel }) {
  return (
    <section id={id} className={`px-6 py-16 ${bg}`}>
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2">
        <div className={reverse ? "order-2 md:order-1" : "order-2"}>
          <div className="card">
            {side}
          </div>
        </div>
        <div className={reverse ? "order-1 md:order-2" : "order-1"}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">{title}</h2>
          <p className="mt-3.5 text-base text-ink-2">{description}</p>
          <ul className="prose-content mt-5">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/contact#counselling" className="btn btn-primary">
              Ask About This Program
            </Link>
            {detailsHref && (
              <Link href={detailsHref} className="btn btn-ghost">
                {detailsLabel || "View full details"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProgramsPage() {
  return (
    <>
      <JsonLd data={coursesJsonLd} />
      <PageHero
        crumb="Programs"
        path="/programs"
        eyebrow="Programs"
        title="A program for wherever you are in the journey"
        description="Every program below comes with a dedicated coach, a personalised plan and full access to the IAS Winnishers learning dashboard on web and mobile."
      />

      <section className="border-b border-line bg-leaf-light px-6 py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-[70ch]">
            <h2 className="font-display text-xl font-semibold md:text-2xl">{mentorship.title}</h2>
            <p className="mt-2 text-[15.5px] text-ink-2">{mentorship.body}</p>
          </div>
          <Link href="/contact#counselling" className="btn btn-ghost flex-none">Ask about mentorship</Link>
        </div>
      </section>

      <ProgramSection
        id="foundation-to-finish"
        reverse
        bg="bg-white"
        eyebrow="Complete Journey · 18–22 Months"
        title="Foundation to Winning Finish Program"
        description={
          <>
            It&apos;s our most complete offering, and the name says exactly
            what it is: an 18–22 month journey that walks with you from your
            <strong> first NCERT to your final interview</strong>: Prelims,
            Mains and Interview, all in one continuous program with one coach
            throughout.
          </>
        }
        bullets={[
          "Full coverage of Prelims, Mains and Interview in one continuous program",
          "A personalised roadmap that evolves as you move through each stage",
          "Weekly one-on-one reviews with your dedicated coach throughout",
          "Built-in confidence coaching, so you finish preparation feeling ready",
          "CSAT aptitude and logical reasoning practice built into the Prelims stage",
          "KPSC KAS preparation mapped into your plan, since much of the UPSC base carries over",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Batch forming now</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Who it&apos;s for</h3>
            <p className="mb-4 text-sm text-ink-2">One continuous, fully supported journey from day one to interview day, without switching programs or coaches.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Duration</h3>
            <p className="text-sm text-ink-2">18–22 months, personalised to your starting point.</p>
          </>
        }
      />

      <ProgramSection
        id="reassess-restart"
        bg="bg-white"
        eyebrow="For Repeat Attempts"
        title="Reassess & Restart Program"
        description="Not clearing an attempt doesn't mean starting over from zero; it means figuring out, honestly, what actually needs to change. This program is for aspirants regrouping after a result, especially the stretch right after Prelims results in June, who need a coach to help them see clearly where to restart rather than guessing on their own."
        bullets={[
          "An honest review of your last attempt: what worked, what didn't, and why",
          "A fresh study plan built from where you actually are, not from scratch",
          "Help deciding whether to revisit Foundation, focus on Prelims, or move straight to Mains prep",
          "A track for KPSC KAS aspirants regrouping after a result, with your plan adjusted for Karnataka State Services",
          "A CSAT check if Paper II cost you the cut-off, with a practice plan to fix it",
          "The same steady, one-on-one coaching model as every other program here",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Rolling admission</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Who it&apos;s for</h3>
            <p className="mb-4 text-sm text-ink-2">Aspirants who've attempted before and need an honest, structured reset, not another generic restart.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Best time to start</h3>
            <p className="text-sm text-ink-2">Right after any result (Prelims, Mains, or Interview) while it&apos;s still fresh.</p>
          </>
        }
      />

      <ProgramSection
        id="prelims-mastery"
        detailsHref="/programs/prelims-mastery"
        detailsLabel="UPSC prelims test series with mentorship"
        bg="bg-paper-2"
        eyebrow="Objective Round · Prelims"
        title="Prelims Mastery Program"
        description="Prelims rewards accuracy under pressure. This program mirrors the actual exam's difficulty and pacing, and every test is followed by a breakdown of exactly which concepts and question types are costing you marks."
        bullets={[
          "Prelims test series: timed, full-length mock tests on the actual exam pattern",
          "Topic-wise and difficulty-wise error analysis",
          "CSAT Aptitude & Logical Reasoning for Prelims Paper II: concept clarity, speed maths, shortcut methods and timed practice",
          "Useful for KPSC KAS Prelims preparation as well, with your coach adjusting the plan",
          "Coach review call after every 3 tests",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Rolling admission</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Format</h3>
            <p className="mb-4 text-sm text-ink-2">Full-length + sectional tests with instant scoring and topic-wise error analysis.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">CSAT Paper II</h3>
            <p className="mb-4 text-sm text-ink-2">Concept clarity, speed maths, shortcut methods and regular practice, so CSAT supports your Prelims rather than decides it.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Best paired with</h3>
            <p className="text-sm text-ink-2">Foundation to Winning Finish Program, or standalone for revision-stage aspirants.</p>
          </>
        }
      />

      <ProgramSection
        id="mains-mastery"
        reverse
        bg="bg-white"
        eyebrow="Descriptive Round · Mains"
        title="Mains Mastery Program"
        description="Mains is won or lost on the page. You'll write weekly answers under exam conditions and get detailed, line-by-line feedback from your coach, across all four GS papers, the Essay paper, and your optional subject."
        bullets={[
          "Weekly GS answer writing across GS I–IV",
          "Essay practice with structured feedback",
          "Dedicated optional subject coaching: Geography, Polity, and Psychology are especially well covered",
          "Mains test series with answer evaluation, including full-length tests closer to the exam",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Rolling admission</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Optional subjects offered</h3>
            <p className="mb-4 text-sm text-ink-2">Geography, Polity, and Psychology are covered in depth. Ask your coach if yours isn&apos;t listed.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Feedback on every answer</h3>
            <p className="text-sm text-ink-2">Structured, line-by-line feedback after each weekly answer submission, discussed with you in your weekly coach session.</p>
          </>
        }
      />

      <ProgramSection
        id="geography"
        bg="bg-paper-2"
        eyebrow="Seasonal · Subject Program"
        title="Geography Made Easy Program"
        description={
          <>
            Geography intimidates a lot of aspirants. This program is built to
            fix that. Held annually in the <strong>last week of December</strong>,
            we break the subject down with maps, diagrams and memory techniques
            instead of dense text.
          </>
        }
        bullets={[
          "Map-based teaching for Physical and Indian Geography",
          "World Geography simplified with visual comparisons",
          "Direct linkages to current affairs and recent events",
          "Practice questions after every topic, reviewed by your coach",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Seasonal · Last week of December</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Format</h3>
            <p className="mb-4 text-sm text-ink-2">Visual, map-first sessions covering Physical, Indian and World Geography.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Can&apos;t attend live?</h3>
            <p className="text-sm text-ink-2">Recordings are provided if you need them.</p>
          </>
        }
      />

      <ProgramSection
        id="economy"
        reverse
        bg="bg-white"
        eyebrow="Seasonal · Subject Program"
        title="Economy Made Easy Program"
        description={
          <>
            You don&apos;t need a commerce background to master Economy for
            UPSC. Held annually in the <strong>first week of February</strong>,
            this program explains the Budget, monetary policy, the Economic
            Survey and growth indicators in plain language.
          </>
        }
        bullets={[
          "Core concepts explained without jargon, from first principles",
          "Budget and Economic Survey walkthroughs every year",
          "Concepts linked directly to that week's current affairs",
          "Regular quizzes to check what's actually sticking",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Seasonal · First week of February</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Who it&apos;s for</h3>
            <p className="mb-4 text-sm text-ink-2">Aspirants from any background who find Economy the most confusing part of the syllabus.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Can&apos;t attend live?</h3>
            <p className="text-sm text-ink-2">Recordings are provided if you need them.</p>
          </>
        }
      />

      <ProgramSection
        id="current-affairs"
        bg="bg-paper-2"
        eyebrow="Seasonal · Subject Program"
        title="Current Affairs Made Easy Program"
        description="Current affairs is the part of the syllabus that never stops growing, so we make it manageable instead of overwhelming. Offered in structured seasonal batches through the year, with concise briefings and static-syllabus linkages."
        bullets={[
          "Concise current affairs briefings, kept short and exam-focused",
          "Compilations for structured revision",
          "Explicit linkages to static syllabus topics",
          "Quizzes to test retention, not just reading",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Seasonal</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Format</h3>
            <p className="mb-4 text-sm text-ink-2">Digestible briefings and a compilation covering the season, with retention-focused quizzes.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Best paired with</h3>
            <p className="text-sm text-ink-2">Every other program, since it runs alongside your entire preparation.</p>
          </>
        }
      />

      <ProgramSection
        id="interview"
        detailsHref="/programs/interview-guidance"
        reverse
        bg="bg-white"
        eyebrow="Personality Test · Interview"
        title="Interview Guidance Program"
        description="The interview tests composure as much as knowledge. We build that composure first, through one-on-one conversations grounded in your own DAF and background, and then test it in mock interviews with personalised feedback."
        bullets={[
          "One-on-one DAF review, question by question, with your coach",
          "Steady, ongoing confidence-building conversations",
          "Current affairs and opinion-building sessions",
          "Mock interviews with personalised feedback as your preparation progresses",
        ]}
        side={
          <>
            <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">Seasonal, post-results</span>
            <h3 className="mb-1.5 font-display text-base font-semibold">Format</h3>
            <p className="mb-4 text-sm text-ink-2">One-on-one sessions that build genuine confidence first, grounded in your own DAF.</p>
            <h3 className="mb-1.5 font-display text-base font-semibold">Also includes</h3>
            <p className="text-sm text-ink-2">Mock interviews, personality-test preparation and steady confidence coaching.</p>
          </>
        }
      />

      <section className="bg-paper-2 px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg2 border border-line bg-white p-8 md:p-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-[30px]">
                Not sure which program fits you?
              </h2>
              <p className="mt-2 max-w-[60ch] text-ink-2">Book a free one-on-one counselling call, in person at our centre in Chandra Layout, Bengaluru, or online from anywhere in India. A coach will help you pick the right starting point.</p>
            </div>
            <Link href="/contact#counselling" className="btn btn-primary">Book Free Counselling</Link>
          </div>
        </div>
      </section>
    </>
  );
}
