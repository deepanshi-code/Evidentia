import Card from "@/components/Card";

export const metadata = { title: "Dashboard | Evidentia" };

// Placeholder data. In later weeks this will come from the backend.
const reviews = [
  {
    title: "Transformers for time-series forecasting",
    description: "8 papers · 6 cells waiting for confirmation.",
  },
  {
    title: "Retrieval-augmented generation",
    description: "5 papers · shared with supervisor.",
  },
];

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Your literature reviews will appear here. Each review groups a set of papers and their
        comparison table. This page is a placeholder until the backend is connected.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <Card
            key={review.title}
            title={review.title}
            description={review.description}
            image="/images/card-table.svg"
            action={{ label: "Open review", href: "#" }}
          />
        ))}
      </div>
    </section>
  );
}
