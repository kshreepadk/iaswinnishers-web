import Link from "next/link";
import PageHero from "@/components/PageHero";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "UPSC & KPSC Career Counselling | 1:1 Guidance in Bengaluru",
  description:
    "Personalised UPSC and KPSC KAS roadmaps for freshers, college students, working professionals and repeaters, at Chandra Layout, Bengaluru or online. Book now.",
  keywords: [
    "UPSC career counselling Bengaluru",
    "KPSC KAS guidance Bengaluru",
    "UPSC preparation roadmap",
    "UPSC for working professionals",
    "UPSC for college students",
    "UPSC repeat attempt strategy",
  ],
  path: "/career-counselling",
});

const AUDIENCES = [
  { title: "College freshers", body: "Start early with a realistic roadmap: which NCERTs to begin with, how to balance your degree, and when to step up." },
  { title: "College students", body: "Plan your final years so your degree, internships and preparation support each other instead of competing." },
  { title: "Working professionals", body: "Work out what is possible around your job: weekly hours, the right time to commit fully, and a sensible Plan B." },
  { title: "Repeat aspirants", body: "An honest look at what happened in your last attempt, and whether to revise your approach, optional or timeline." },
];

const STAGES = [
  { title: "NCERT foundations", body: "Where to start, in what order, and how long your base-building should realistically take." },
  { title: "CSAT readiness", body: "A frank check on Paper II, so aptitude and reasoning do not become the reason you miss the cut-off." },
  { title: "Optional and Mains readiness", body: "Choosing an optional that suits your background, and judging when your answer writing is ready for Mains." },
  { title: "Attempt strategy", body: "How many attempts to plan for, when to attempt UPSC or KPSC KAS, and when to change direction." },
];

export default function CareerCounsellingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Career Counselling", path: "/career-counselling" }])} />
      <PageHero
        crumb="Career Counselling"
        eyebrow="Plan B, Taken Seriously"
        title="Preparing for IAS shouldn't mean putting the rest of your career on hold."
        description="Every aspirant deserves a real Plan B, not as a sign of giving up on Plan A, but because time spent preparing is time that should count either way. That's why career counselling sits alongside your exam coaching, not after it, and it's grounded in a psychometric assessment that maps your actual interests and aptitudes, not just your degree."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[2fr_1fr]">
          <article className="prose-content">
            <h2 className="!mt-0">Why we built this in</h2>
            <p>
              Years of UPSC preparation are years of your career too. Aspirants
              who never map out an alternative path often feel every attempt is
              all-or-nothing, and that pressure makes the exam itself harder,
              not easier. A clear Plan B doesn&apos;t compete with your UPSC
              attempt; it takes the panic out of it.
            </p>
            <h3>What career counselling covers</h3>
            <ul>
              <li>A psychometric assessment that maps your genuine interests, aptitudes, and personality fit, not just your degree on paper.</li>
              <li>Mapping your existing skills and degree to real alternative career paths.</li>
              <li>Guidance on further studies, competitive exams, or private-sector roles that fit your timeline.</li>
              <li>Keeping your options current, so a change in direction is a decision, not a scramble.</li>
              <li>A written summary of your assessment results and recommended paths, so you have something concrete to refer back to.</li>
            </ul>
          </article>

          <aside className="flex flex-col gap-5">
            <div className="side-card">
              <span className="eyebrow">Start Here</span>
              <h4 className="mt-3.5 mb-2.5 font-display text-[15px] font-semibold">Take the Psychometric Assessment</h4>
              <p className="mb-4 text-sm text-ink-2">
                Every career counselling conversation starts with a
                psychometric assessment, a structured way to understand your
                real interests and strengths.
              </p>
              <Link href="/contact#counselling" className="btn btn-primary w-full !py-2.5 text-sm">
                Ask About the Assessment
              </Link>
            </div>
            <div className="side-card">
              <span className="eyebrow">How It Works</span>
              <h4 className="mt-3.5 mb-2.5 font-display text-[15px] font-semibold">A dedicated part of your coaching</h4>
              <p className="mb-4 text-sm text-ink-2">
                Career counselling is folded into your regular coaching
                relationship, so the same coach who knows your UPSC plan can
                walk you through your Plan B.
              </p>
              <Link href="/contact#counselling" className="btn btn-primary w-full !py-2.5 text-sm">
                Ask Your Coach About It
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper-2 px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="eyebrow justify-center">Who It Is For</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
              Honest UPSC and KPSC KAS guidance, whatever your starting point
            </h2>
            <p className="mt-3.5 text-ink-2">
              Meet us one-on-one at Chandra Layout, Bengaluru, or join online
              from anywhere in India.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="card">
                <h3 className="mb-2 font-display text-[18px] font-semibold">{a.title}</h3>
                <p className="text-[14.5px] text-ink-2">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="eyebrow justify-center">Realistic Stage Planning</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
              A roadmap you can actually follow
            </h2>
            <p className="mt-3.5 text-ink-2">
              Your counselling conversation maps four things, so you know what to do next and why.
            </p>
          </div>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {STAGES.map((st, i) => (
              <li key={st.title} className="flex gap-4 rounded-md2 border border-line bg-paper p-6">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-display text-base font-semibold">{st.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact#counselling" className="btn btn-primary">Book Free Counselling</Link>
            <Link href="/programs" className="btn btn-ghost">Explore Programs</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper-2 px-6 py-16 text-center">
        <div className="mx-auto max-w-[680px]">
          <span className="eyebrow justify-center">Our Belief</span>
          <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
            Preparation time is never wasted time.
          </h2>
          <p className="mt-3.5 text-ink-2">
            Our motto isn&apos;t just about the exam; it&apos;s about making
            sure every aspirant realises their full potential, whichever
            direction that ends up taking.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg2 bg-ink p-8 md:p-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white md:text-[30px]">Questions first?</h2>
              <p className="mt-2 text-white/70">Ask your coach how career counselling fits your plan, on your free counselling call.</p>
            </div>
            <Link href="/contact#counselling" className="btn bg-marigold text-ink hover:bg-marigold-dark">
              Book Your Free Counselling Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
