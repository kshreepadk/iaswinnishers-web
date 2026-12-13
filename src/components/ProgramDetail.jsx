import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { getFeaturedProgram } from "@/content/featured-programs";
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
        eyebrow={program.eyebrow}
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
                {program.status}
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
    </>
  );
}
