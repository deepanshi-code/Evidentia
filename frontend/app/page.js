import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  {
    title: "Find papers",
    description:
      "Search open-access papers through arXiv or upload a PDF, and group them into a review.",
    image: "/images/card-discover.svg",
    action: { label: "Go to dashboard", href: "/dashboard" },
  },
  {
    title: "Extract with proof",
    description:
      "Each problem, method, dataset, metric and result comes with a quote that is checked against the paper text.",
    image: "/images/card-verify.svg",
    action: { label: "How it works", href: "/about" },
  },
  {
    title: "Review together",
    description:
      "Students confirm or correct each cell, and supervisors comment on the ones they doubt.",
    image: "/images/card-review.svg",
  },
];

export default function Home() {
  return (
    <>
      <Hero
        headline="Compare research papers with evidence you can check"
        subheadline="Evidentia turns your papers into a comparison table where every value links to a verified quote from its source."
        ctaLabel="Start a review"
        ctaHref="/dashboard"
        image="/images/hero-table.svg"
        imageAlt="A comparison table with verified and unsupported cells and a highlighted source quote"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900">How it works</h2>
        <p className="mt-2 text-slate-600">
          Three steps from a pile of PDFs to a table you can trust.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </>
  );
}
