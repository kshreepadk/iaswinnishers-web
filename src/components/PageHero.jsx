import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function PageHero({ crumb, path, parent, eyebrow, title, description, center = false }) {
  return (
    <section className={`border-b border-line px-6 pb-10 pt-7 ${center ? "text-center" : ""}`}>
      {crumb && path && <JsonLd data={breadcrumbJsonLd([...(parent ? [{ name: parent.label, path: parent.href }] : []), { name: crumb, path }])} />}
      <div className={`mx-auto max-w-[1200px] ${center ? "max-w-[640px]" : ""}`}>
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-3.5 text-[13.5px] text-ink-2">
            <Link href="/" className="hover:text-coral">Home</Link> /{" "}
            {parent && (
              <>
                <Link href={parent.href} className="hover:text-coral">{parent.label}</Link> /{" "}
              </>
            )}
            <span aria-current="page">{crumb}</span>
          </nav>
        )}
        {eyebrow && <span className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</span>}
        <h1 className="mt-3.5 font-display text-[30px] font-semibold leading-tight md:text-[46px]">
          {title}
        </h1>
        {description && (
          <p className={`mt-3.5 max-w-[60ch] text-base text-ink-2 md:text-[16.5px] ${center ? "mx-auto" : ""}`}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
