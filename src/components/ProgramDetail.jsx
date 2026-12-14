import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { getFeaturedProgram, mentorship } from "@/content/featured-programs";
import { SITE_URL } from "@/lib/seo";

// Shared layout for the featured program detail pages.
export default function ProgramDetail({ program }) {
  const other = getFeaturedProgram(program.otherSlug);

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.name,
    description: program.courseDescription,
    url: `${SITE_URL}${program.path}`,
    inLanguage: "en-IN",
    provider: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={courseLd} />
      <PageHero
        crumb={program.name}
        path={program.path}
        parent={{ label: "Programs", href: "/programs" }}
        title={program.name}
        description={program.description}
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-[30px]">What is included</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {program.bullets.map((b) => (
                <li key={b} className="flex gap-3 rounded-md2 border border-line bg-paper p-5 text-[15px] text-ink-2">
                  <span aria-hidden="true" className="font-bold text-coral">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#counselling" className="btn btn-primary">Book a counselling call</Link>
              <Link href="/programs" className="btn btn-ghost">See all programs</Link>
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            <div className="card">
              <span className="mb-2 inline-block rounded-full bg-leaf-light px-3 py-1 text-[11.5px] font-bold uppercase text-leaf">
                {program.openTag}
              </span>
              {program.facts.map((f, i) => (
                <div key={f.label}>
                  <h3 className="mb-1.5 font-display text-base font-semibold">{f.label}</h3>
                  <p className={`text-sm text-ink-2 ${i < program.facts.length - 1 ? "mb-4" : ""}`}>{f.body}</p>
                </div>
              ))}
            </div>
            {other && (
              <div className="side-card">
                <h3 className="mb-2 font-display text-[15px] font-semibold">Also see</h3>
                <p className="mb-4 text-sm text-ink-2">{other.name}</p>
                <Link href={other.path} className="btn btn-ghost w-full !py-2.5 text-sm">View details</Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="bg-paper-2 px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-[30px]">Who it is for</h2>
            <ul className="prose-content mt-5">
              {program.who.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <h2 className="mt-10 font-display text-2xl font-semibold md:text-[30px]">What you leave with</h2>
            <ul className="prose-content mt-5">
              {program.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-[30px]">How it works</h2>
            <ol className="mt-6 grid gap-4">
              {program.steps.map((st, i) => (
                <li key={st.title} className="flex gap-4 rounded-md2 border border-line bg-white p-5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-coral font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold">{st.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-2">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[900px] rounded-lg2 border border-line bg-leaf-light p-8 text-center md:p-12">
          <span className="eyebrow justify-center">Mentorship</span>
          <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">{mentorship.title}</h2>
          <p className="mx-auto mt-3.5 max-w-[60ch] text-ink-2">{mentorship.body}</p>
          <ul className="mx-auto mt-6 grid max-w-[620px] gap-2.5 text-left text-[15px] text-ink-2 sm:grid-cols-1">
            {mentorship.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span aria-hidden="true" className="font-bold text-leaf">✓</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <Link href="/contact#counselling" className="btn btn-primary mt-7">Talk to us about mentorship</Link>
        </div>
      </section>
    </>
  );
}
