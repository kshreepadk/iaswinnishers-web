import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Contact IAS Winnishers | Chandra Layout, Bengaluru",
  description:
    "Book a free 1:1 UPSC or KPSC/KAS counselling call at IAS Winnishers, Chandra Layout, Bengaluru, in person or online. Call, WhatsApp or email us today.",
  keywords: [
    "contact IAS Winnishers",
    "UPSC coaching Chandra Layout",
    "KPSC KAS coaching Bengaluru",
    "UPSC counselling call Bengaluru",
    "1:1 UPSC coaching Bengaluru",
    "IAS coaching Bengaluru contact",
  ],
  path: "/contact",
});

const ADDRESS_TEXT = "#1218, First Floor, OJPlex Complex, Chandra Layout, Bengaluru, Karnataka 560040";
const HOURS_TEXT = "Monday to Sunday, 8:00 AM to 8:00 PM";
const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_TEXT)}`;
const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_TEXT)}&output=embed`;

const { "@context": _breadcrumbContext, ...breadcrumbLd } = breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]);

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbLd,
    {
      "@type": "ContactPage",
      "@id": "https://iaswinnishers.com/contact#webpage",
      name: "Contact IAS Winnishers",
      url: "https://iaswinnishers.com/contact",
      inLanguage: "en-IN",
      about: { "@id": "https://iaswinnishers.com/#organization" },
      mainEntity: { "@id": "https://iaswinnishers.com/#organization" },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <PageHero
        crumb="Contact"
        eyebrow="Let's Talk"
        title="Start with one honest conversation"
        description="Book a free counselling call, in person at our Chandra Layout centre or online, or reach out directly, whichever feels right for where you are."
      />

      <section id="counselling" className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-lg2 border border-line bg-white p-8 md:p-9">
            <h2 className="mb-2 font-display text-2xl font-semibold">Book a Free Counselling Call</h2>
            <p className="mb-3 text-ink-2">
              20 minutes one-on-one with a coach: where you stand, what&apos;s
              realistic, and what your first month could look like. Meet us in
              person at Chandra Layout, Bengaluru, or take the call online from
              anywhere in India. UPSC and KPSC KAS aspirants are both welcome.
            </p>
            <p className="mb-6 text-sm text-ink-2">
              Fill in the form and we will get back to you to fix a time that suits you.
            </p>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-5">
            <div className="side-card">
              <h2 className="mb-3.5 font-display text-[15px] font-semibold">Visit or reach us</h2>
              <ul className="flex flex-col gap-4 text-sm text-ink-2">
                <li>
                  <strong className="block text-ink">Centre</strong>
                  <address className="not-italic leading-relaxed">{ADDRESS_TEXT}</address>
                  <a href={MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block font-semibold text-coral-dark hover:underline">
                    Open in Google Maps
                  </a>
                </li>
                <li>
                  <strong className="block text-ink">Hours</strong>
                  {HOURS_TEXT}
                </li>
                <li>
                  <strong className="block text-ink">Phone</strong>
                  <a href="tel:+919886273325" className="font-semibold text-coral-dark hover:underline">+91 98862 73325</a>
                </li>
                <li>
                  <strong className="block text-ink">Email</strong>
                  <a href="mailto:vinayenterprising@gmail.com" className="font-semibold text-coral-dark hover:underline">vinayenterprising@gmail.com</a>
                </li>
              </ul>
            </div>
            <div className="h-[300px] overflow-hidden rounded-md2 border border-line">
              <iframe
                title="IAS Winnishers location map, Chandra Layout, Bengaluru"
                loading="lazy"
                src={MAPS_EMBED_URL}
                className="h-full w-full border-0"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
