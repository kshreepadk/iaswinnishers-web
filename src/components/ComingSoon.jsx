import Link from "next/link";
import LeadForm from "@/components/LeadForm";

// Shared body for "coming soon" placeholder pages (Quiz, Daily Current Affairs).
// Each page supplies its own copy; this keeps layout and the notify form identical.
export default function ComingSoon({ planned, plannedTitle, formTitle, formBody, formSource, buttonLabel, related }) {
  return (
    <>
      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="eyebrow">Coming Soon</span>
            <h2 className="mt-3.5 font-display text-2xl font-semibold md:text-[30px]">{plannedTitle}</h2>
            <ul className="mt-6 grid gap-4">
              {planned.map((item) => (
                <li key={item.title} className="rounded-md2 border border-line bg-paper p-5">
                  <h3 className="font-display text-base font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] text-ink-2">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col gap-5">
            <div className="side-card">
              <h3 className="mb-2 font-display text-[17px] font-semibold">{formTitle}</h3>
              <p className="mb-4 text-sm text-ink-2">{formBody}</p>
              <LeadForm buttonLabel={buttonLabel} source={formSource} />
            </div>
            {related && (
              <div className="side-card">
                <h3 className="mb-2 font-display text-[15px] font-semibold">{related.title}</h3>
                <p className="mb-4 text-sm text-ink-2">{related.body}</p>
                <Link href={related.href} className="btn btn-ghost w-full !py-2.5 text-sm">
                  {related.label}
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
