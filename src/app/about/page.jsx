import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { MAPS_DIRECTIONS_URL } from "@/lib/siteConfig";

export const metadata = buildMetadata({
  title: "About IAS Winnishers | 1:1 UPSC & KPSC Coaching in Bengaluru",
  description:
    "Meet IAS Winnishers, a Chandra Layout, Bengaluru institute founded in 2018 by Vinay Kumar R, offering 1:1 coaching for UPSC CSE and KPSC/KAS aspirants.",
  keywords: [
    "about IAS Winnishers",
    "Vinay Kumar R IAS mentor",
    "UPSC coaching Chandra Layout",
    "KPSC KAS coaching Bengaluru",
    "1:1 UPSC coaching Bengaluru",
    "UPSC mentorship Bengaluru",
  ],
  path: "/about",
});

const ADDRESS_TEXT = "#1218, First Floor, OJPlex Complex, Chandra Layout, Bengaluru, Karnataka 560040";
const HOURS_TEXT = "Monday to Sunday, 8:00 AM to 8:00 PM";
const PHONE_TEXT = "+91 98862 73325";

const AUDIENCES = [
  { title: "College freshers", body: "Start early and start right, with NCERT foundations and a plan that fits around your college years." },
  { title: "College students", body: "Balance your degree and your preparation with a coach who adjusts the plan to your timetable and exams." },
  { title: "Working professionals", body: "Prepare around your job with a realistic weekly plan, flexible one-on-one sessions and steady accountability." },
];

const FAQS = [
  {
    q: "Where is IAS Winnishers located?",
    a: `We are at ${ADDRESS_TEXT}. Our centre is open ${HOURS_TEXT}. You can call us on ${PHONE_TEXT}.`,
  },
  {
    q: "Is the coaching one-on-one or in batches?",
    a: "Coaching at IAS Winnishers is one-on-one: each aspirant has a dedicated personal coach who plans, reviews and adjusts their preparation. Where we teach in groups, the batches are small. We coach only one person at a time.",
  },
  {
    q: "Can I join online, or do I need to be in Bengaluru?",
    a: "Both options are open. You can visit our centre at Chandra Layout, Bengaluru, or join one-on-one counselling and coaching online from anywhere in India.",
  },
  {
    q: "Do you coach for KPSC KAS as well as UPSC?",
    a: "Yes. We coach for the UPSC Civil Services Examination and for KPSC KAS, with your coach mapping the plan to the exam you are preparing for.",
  },
  {
    q: "Do you offer a test series and mock interviews?",
    a: "Yes. Prelims Mastery includes a test series of timed, full-length mock tests with error analysis, Mains Mastery includes a Mains test series with answer evaluation, and the Interview Guidance Program includes mock interviews with personalised feedback.",
  },
  {
    q: "Who is IAS Winnishers for?",
    a: "College freshers, college students and working professionals. Your coach builds the plan around your time, your background and your starting point.",
  },
];

const { "@context": _breadcrumbContext, ...breadcrumbLd } = breadcrumbJsonLd([{ name: "About", path: "/about" }]);

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbLd,
    {
      "@type": "Person",
      "@id": "https://iaswinnishers.com/about#founder",
      name: "Vinay Kumar Rajgopal",
      alternateName: "Vinay Kumar R",
      jobTitle: "Founder and Senior Mentor",
      image: "https://iaswinnishers.com/team/vinay-kumar.jpg",
      url: "https://iaswinnishers.com/about#founder",
      worksFor: { "@id": "https://iaswinnishers.com/#organization" },
      knowsAbout: ["UPSC Civil Services Examination", "KPSC KAS", "UPSC interview guidance", "UPSC mock interviews", "UPSC test series", "Personal coaching"],
      sameAs: ["https://www.youtube.com/@vinaykumarr9273"],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <PageHero
        crumb="About Us"
        eyebrow="Our Story"
        title="We started IAS Winnishers around one idea: every aspirant deserves their own coach."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[2fr_1fr]">
          <article className="prose-content">
            <h2 className="!mt-0">Why we exist</h2>
            <div className="mb-6 flex w-fit items-center gap-4 rounded-md2 bg-paper-2 px-5 py-4">
              <span className="font-display text-[32px] font-bold text-ink">1:1</span>
              <span className="font-mono text-[12.5px] font-semibold uppercase tracking-wide text-ink-2">
                Coach per aspirant
              </span>
            </div>
            <p>
              Most coaching is built for the batch of 150, not the one aspirant
              working through a tough optional subject. We spoke to hundreds of
              aspirants across Bengaluru and India, and designed Winnishers
              around what actually helps: a named coach, a plan that adapts to
              you, and steady support all the way to the interview.
            </p>
            <p>
              Every year, thousands of capable aspirants start their UPSC
              journey with energy, and lose it somewhere along the way. Not
              because they lack ability, but because the preparation itself is
              exhausting: scattered guidance, generic batches, and no one
              tracking how they&apos;re actually doing as a person, not just as
              a rank number.
            </p>

            <h3>Why &quot;Winnishers&quot;?</h3>
            <p>
              The name is a mash-up of &quot;Winning&quot; and &quot;Finish&quot;,
              the promise we make to every aspirant who walks through our
              doors: not just to win, but to finish what they started, all the
              way to the end. It&apos;s not enough to be sharp on exam day; you
              need to be the kind of aspirant who keeps showing up, stage after
              stage, and finishes strong.
            </p>
            <p>
              Founded in Bengaluru, IAS Winnishers grew out of one-on-one
              mentorship work: long conversations, weekly test discussions,
              and interview coaching that treated each aspirant as a whole
              person, not a batch number. That approach is now the foundation
              of everything we do.
            </p>

            <h2>How we coach differently</h2>
            <p>
              From the day you join, one coach is responsible for your
              progress: your weekly plan, your answer sheets, your doubts, and
              your morale. They adjust the plan as your strengths change, so
              you&apos;re never following a template built for someone else.
            </p>
            <ul>
              <li>Weekly one-on-one review with your coach</li>
              <li>A living, adjustable study plan, never fixed in stone</li>
              <li>Confidence and wellbeing check-ins woven into every coaching cycle</li>
            </ul>

            <h3>What we believe</h3>
            <ul>
              <li>Every aspirant prepares differently; a good coach adjusts the plan, not the aspirant.</li>
              <li>Confidence and clarity are exam skills, not soft extras.</li>
              <li>Consistent, honest feedback beats generic study material every time.</li>
            </ul>

            <h2>Our approach to each stage</h2>
            <h3>Foundation to Winning Finish Program</h3>
            <p>NCERT-based concept building and a syllabus map tailored to how much time you actually have, carried through every stage in one continuous journey.</p>
            <h3>Prelims Mastery</h3>
            <p>A Prelims test series of timed mock tests that mirror the real exam, followed by error analysis that tells you exactly what to fix.</p>
            <h3>Mains Mastery</h3>
            <p>Weekly answer writing across all GS papers and your optional subject (Geography, Polity and Psychology are especially well covered), plus a Mains test series and essay practice reviewed line by line by your coach.</p>
            <h3>Interview Mastery</h3>
            <p>One-on-one DAF review, mock interviews with personalised feedback and steady, honest conversations that build real confidence for the personality test.</p>
          </article>

          <aside className="flex flex-col gap-5">
            <div className="side-card">
              <h4 className="mb-3.5 font-display text-[15px] font-semibold">What guides every decision here</h4>
              <ul className="flex flex-col gap-3">
                {[
                  "The aspirant's wellbeing matters as much as their score.",
                  "Personalised beats generic, every time.",
                  "Honest feedback, delivered kindly, moves people forward fastest.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-ink-2">
                    <span className="mt-0.5 flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-leaf-light text-[10px] text-leaf">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-card">
              <h4 className="mb-3 font-display text-[15px] font-semibold">Talk to us</h4>
              <p className="mb-4 text-sm text-ink-2">
                Have questions about the coaching model or a program? We&apos;re happy to walk you through it.
              </p>
              <Link href="/contact" className="btn btn-ghost w-full">Contact Us</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper-2 px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="eyebrow justify-center">Who We Coach</span>
            <h2 className="mt-3.5 font-display text-3xl font-semibold md:text-[38px]">
              One-on-one coaching for UPSC and KPSC KAS aspirants
            </h2>
            <p className="mt-4 text-[16.5px] text-ink-2">
              Founded in 2018 at Chandra Layout, Bengaluru, IAS Winnishers coaches one aspirant at a time, whatever stage of life you are in.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="card">
                <h3 className="mb-2 font-display text-[19px] font-semibold">{a.title}</h3>
                <p className="text-[15px] text-ink-2">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="founder" className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1200px] text-center">
          <span className="eyebrow justify-center">The Founder</span>
          <h2 className="mt-3.5 font-display text-3xl font-semibold md:text-[42px]">
            Meet the founder
          </h2>
          <div className="mx-auto mt-10 grid max-w-[1000px] items-start gap-8 rounded-lg2 border border-line bg-white p-7 text-left md:grid-cols-[240px_1fr] md:gap-10 md:p-10">
            <Image
              src="/team/vinay-kumar.jpg"
              alt="Vinay Kumar Rajgopal"
              width={480}
              height={480}
              className="mx-auto h-[200px] w-[200px] rounded-2xl object-cover md:h-[240px] md:w-[240px]"
            />
            <div>
              <h3 className="font-display text-2xl font-semibold">Vinay Kumar Rajgopal</h3>
              <p className="mb-4 mt-1 text-[13.5px] font-bold text-coral-dark">
                Founder, Academic Director &amp; Senior Mentor, IAS Winnishers
              </p>
              <div className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-ink-2">
                <p>
                  Vinay Kumar R is the senior mentor behind IAS Winnishers&apos; one-on-one coaching: he guides the coaches and mentors aspirants directly through Prelims, Mains and the Personality Test.
                </p>
                <p>
                  Vinay Kumar Rajgopal is an Author, Speaker and High impact
                  personal transformation coach.
                </p>
                <p>
                  As a Master NLP practitioner and a Peak Performance IAS Mentor
                  and Coach, his expertise stems out of his 21 years of
                  experience of guiding and training thousands of IAS Aspirants
                  to excellence in civil service exam. His mission is to build
                  IAS aspirants into conscious, knowledgeable and principle
                  centered human beings who can be great assets to the pool of
                  country’s top notch administrative leadership. As the founder
                  and academic director of IAS Winnishers, he is engaged in
                  nurturing brilliant pedagogy and competent coaches who
                  facilitate the preparation of students in a highly
                  methodical and organic way.
                </p>
                <p>
                  As a soft skill trainer for more than a decade now and NLP
                  coach with international exposure along with his ongoing
                  research on neuroscience and positive psychology, he is an
                  interview guidance specialist.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className="bg-paper-2 px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="eyebrow">Visit Us</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">
              Our centre at Chandra Layout, Bengaluru
            </h2>
            <address className="mt-5 not-italic leading-relaxed text-ink-2">
              <strong className="text-ink">IAS Winnishers</strong>
              <br />
              {ADDRESS_TEXT}
            </address>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-ink-2">
              <li><strong className="text-ink">Hours:</strong> {HOURS_TEXT}</li>
              <li>
                <strong className="text-ink">Phone:</strong>{" "}
                <a href="tel:+919886273325" className="font-semibold text-coral-dark hover:underline">{PHONE_TEXT}</a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Get directions</a>
              <Link href="/contact#counselling" className="btn btn-ghost">Book a counselling call</Link>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold md:text-[30px]">Common questions</h2>
            <div className="mt-5 grid gap-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-md2 border border-line bg-white p-5">
                  <summary className="cursor-pointer list-none font-display text-base font-semibold text-ink">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-[15px] text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg2 bg-white p-8 border border-line md:p-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-[30px]">
                Curious how a coach would work with you specifically?
              </h2>
              <p className="mt-2 text-ink-2">Book a free one-on-one counselling call, in person at Chandra Layout, Bengaluru, or online. No obligation.</p>
            </div>
            <Link href="/contact#counselling" className="btn btn-primary">Book Free Counselling</Link>
          </div>
        </div>
      </section>
    </>
  );
}
