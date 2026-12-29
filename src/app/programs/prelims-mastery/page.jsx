import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import PrelimsSessionForm from "@/components/PrelimsSessionForm";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "UPSC Prelims Test Series 2027 with Mentorship",
  description:
    "UPSC prelims test series with mentorship by Vinay Kumar R. A 1-on-1 daily target study plan for Prelims 2027, online and in Bengaluru. Book a session.",
  keywords: [
    "UPSC prelims test series with mentorship",
    "UPSC prelims test series 2027",
    "1-on-1 UPSC mentorship",
    "UPSC prelims test series online",
    "UPSC prelims mentorship Bengaluru",
    "UPSC prelims repeaters",
    "Prelims Mastery Program",
    "Vinay Kumar R",
    "UPSC coaching Bengaluru",
    "Self Love 2.0",
  ],
  path: "/programs/prelims-mastery",
});

const WHATSAPP_NUMBER = "919886273325";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi, I would like to book the one-time 1-on-1 session for the Prelims Mastery Program."
)}`;

const STATS = [
  { value: "21+ Years", label: "Mentorship experience" },
  { value: "20,000+", label: "Aspirants guided" },
  { value: "Self Love 2.0", label: "Authored by Vinay Sir" },
];

const SYSTEM = [
  {
    n: "01",
    tag: "Zero Postponing",
    title: "Daily Plan Completion",
    body: "A daily target UPSC prelims study plan that is finished every day with excellence. No carrying work over, and no pile-up before a test.",
  },
  {
    n: "02",
    tag: "Sustainable Pace",
    title: "Consistency, No Burnout",
    body: "1-on-1 UPSC mentorship keeps a steady daily rhythm you can hold for months, with rest built in, so consistency never costs you your energy.",
  },
  {
    n: "03",
    tag: "Exam Readiness",
    title: "Daily Confidence Building",
    body: "Small daily wins across the test series build confidence step by step. Repeaters in particular gain a calmer, clearer approach to Prelims day.",
  },
  {
    n: "04",
    tag: "Mental Well-Being",
    title: "Self Love 2.0 Grounding",
    body: "Vinay Kumar R is the author of Self Love 2.0. His approach grounds discipline in self-respect rather than guilt or exhaustion.",
  },
];

const FAQS = [
  {
    q: "How to avoid burnout during UPSC Prelims preparation?",
    a: "Burnout usually comes from plans that are too big to finish, work carried over from one day to the next, and no real rest. A better approach is a daily target UPSC prelims study plan that is realistic, finished every day, and has rest built in, so your pace stays steady for months. In the Prelims Mastery Program your coach reviews the plan with you, adjusts it as your energy and test scores change, and keeps the focus on finishing today's plan well. If stress ever feels overwhelming, please also speak to a qualified mental health professional.",
  },
  {
    q: "How does mentorship support mental wellbeing for UPSC aspirants?",
    a: "Preparation is long, and doubt, comparison and guilt about postponed work can wear an aspirant down. Vinay Kumar R has over 21 years of experience mentoring aspirants and is the author of Self Love 2.0. His 1-on-1 UPSC mentorship builds discipline on self-respect rather than guilt or exhaustion, with regular conversations that help you stay calm, consistent and confident through the Prelims test series.",
  },
  {
    q: "Is the UPSC prelims test series 2027 suitable for repeaters?",
    a: "Yes. The program works for first-attempt aspirants and repeaters alike. If you have attempted Prelims before, the one-time 1-on-1 session is a good place to talk through your preparation and rebuild a daily plan you can actually follow.",
  },
  {
    q: "Is the mentorship online or in Bengaluru?",
    a: "Both. You can join online over Zoom or Google Meet, meet in person at our centre in Chandra Layout, Bengaluru, or take the session by phone. Choose your preferred mode in the booking form.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const pageLd = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Prelims Mastery Program",
    description:
      "UPSC prelims test series with mentorship by Vinay Kumar R for Prelims 2027, online and in Bengaluru: a daily target study plan, sustainable consistency, exam-day confidence and mental well-being support.",
    url: "https://iaswinnishers.com/programs/prelims-mastery",
    inLanguage: "en-IN",
    provider: { "@id": "https://iaswinnishers.com/#organization" },
  },
  breadcrumbJsonLd([
    { name: "Programs", path: "/programs" },
    { name: "Prelims Mastery Program", path: "/programs/prelims-mastery" },
  ]),
  faqLd,
];

const goldBtn =
  "inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-6 py-3.5 text-[15px] font-bold text-[#071326] transition-colors hover:bg-[#E5C158]";
const outlineBtn =
  "inline-flex items-center justify-center rounded-full border border-[#D4AF37] px-6 py-3.5 text-[15px] font-bold text-[#E5C158] transition-colors hover:bg-[#D4AF37]/10";

export default function PrelimsMasteryPage() {
  return (
    <div className="bg-[#071326] pb-20 text-[#F5F7FA] md:pb-0">
      <JsonLd data={pageLd} />

      {/* The site's floating call and WhatsApp buttons would sit under the mobile bottom bar on this page. */}
      <style>{`@media (max-width: 767px){a[aria-label="Call now"],a[aria-label="Chat on WhatsApp"]{display:none !important}}`}</style>

      {/* Sticky sub-header, sits just under the main site header */}
      <div className="sticky top-[62px] z-40 border-b border-white/10 bg-[#0A1930]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3">
          <p className="text-[13px] font-semibold leading-snug text-[#D3DCEB] sm:text-sm">
            IAS Winnishers <span className="text-[#D4AF37]">|</span> Bengaluru &amp; Online
            <span className="hidden sm:inline"> &bull; One-on-One UPSC Mentorship</span>
          </p>
          <a href="#book-session" className="flex-none rounded-full bg-[#D4AF37] px-4 py-2 text-[13px] font-bold text-[#071326] hover:bg-[#E5C158]">
            Book 1-on-1 Session
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="px-5 pb-14 pt-10 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
          <div>
            <h1 className="font-display text-[32px] font-semibold leading-[1.12] text-[#F5F7FA] md:text-[48px]">
              UPSC Prelims Test Series &amp; Mentorship: Finish Today&apos;s Plan With Excellence
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-[#E5C158] md:text-xl">
              No Postponing. No Burnout.
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#D3DCEB] md:text-[17px]">
              An intensive UPSC prelims test series with 1-on-1 UPSC mentorship by Vinay Kumar R,
              for freshers and repeaters targeting Prelims 2027, online and in Bengaluru. Complete each
              day&apos;s plan, walk into the exam hall with confidence, and look after your mental
              well-being all the way to Prelims day.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#book-session" className={goldBtn}>Book Your One-Time 1-on-1 Coach Session</a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={outlineBtn}>Ask on WhatsApp</a>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
              {STATS.map((s) => (
                <div key={s.value} className="rounded-xl border border-white/10 bg-[#0C1E3A] px-3 py-4 text-center">
                  <dt className="font-display text-lg font-semibold text-[#E5C158] sm:text-2xl">{s.value}</dt>
                  <dd className="mt-1 text-[12px] leading-snug text-[#C8D2E3] sm:text-[13px]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-[#0C1E3A] p-6 text-center md:p-8">
            <Image
              src="/team/vinay-kumar.jpg"
              alt="Vinay Kumar R, Founder and Lead Mentor, IAS Winnishers"
              width={528}
              height={528}
              priority
              sizes="(min-width: 768px) 320px, 240px"
              className="mx-auto h-[240px] w-[240px] rounded-2xl object-cover md:h-[320px] md:w-[320px]"
            />
            <h2 className="mt-5 font-display text-xl font-semibold text-[#F5F7FA]">Vinay Kumar R</h2>
            <p className="mt-1 text-sm font-semibold text-[#E5C158]">Founder &amp; Lead Mentor &bull; Author of Self Love 2.0</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#D3DCEB]">
              Every day has a plan, and every plan is finished with excellence.
              Discipline here is built on self-respect, not guilt or exhaustion.
            </p>
          </aside>
        </div>
      </section>

      {/* System */}
      <section className="border-t border-white/10 bg-[#0A1930] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-[28px] font-semibold text-[#F5F7FA] md:text-[36px]">
            How the Prelims Mastery System Works
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SYSTEM.map((c) => (
              <div key={c.n} className="rounded-2xl border border-white/10 bg-[#0C1E3A] p-6">
                <p className="text-sm font-bold tracking-wide text-[#D4AF37]">{c.n} &bull; {c.tag}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F7FA]">{c.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#C8D2E3]">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book-session" className="scroll-mt-32 px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div>
            <h2 className="font-display text-[28px] font-semibold text-[#F5F7FA] md:text-[36px]">
              Book Your One-Time 1-on-1 Coach Session
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D3DCEB]">
              This is a one-time introductory 1-on-1 UPSC mentorship session. You speak directly with the
              coach about your preparation and build a daily target UPSC prelims study plan, whether you are
              a first-attempt aspirant or a repeater, before you commit to anything.
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#C8D2E3]">
              Online, in person at Chandra Layout, Bengaluru, or by phone. Fill in the form and we will
              confirm your slot on WhatsApp.
            </p>
          </div>
          <PrelimsSessionForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/10 bg-[#0A1930] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-[860px]">
          <h2 className="font-display text-[28px] font-semibold text-[#F5F7FA] md:text-[36px]">
            Prelims Mentorship FAQs
          </h2>
          <div className="mt-8 flex flex-col gap-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/10 bg-[#0C1E3A] p-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[16px] font-semibold text-[#F5F7FA]">
                  <h3 className="font-semibold">{f.q}</h3>
                  <span aria-hidden="true" className="mt-0.5 text-xl leading-none text-[#D4AF37] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#C8D2E3]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#071326] px-4 py-3 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`${outlineBtn} !px-4 !py-3`}>WhatsApp</a>
          <a href="#book-session" className={`${goldBtn} !px-4 !py-3`}>Book 1-on-1</a>
        </div>
      </div>
    </div>
  );
}
