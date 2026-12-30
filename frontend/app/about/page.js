export const metadata = { title: "About | Evidentia" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">About Evidentia</h1>
      <p className="mt-4 leading-7 text-slate-600">
        Students writing a literature review read long papers and compare their findings by hand.
        AI summaries are faster, but they are hard to check. Evidentia only shows an extracted value
        when its supporting quote is found in the paper, so every cell in the comparison table can
        be traced back to its source.
      </p>
      <p className="mt-4 leading-7 text-slate-600">
        This page is a placeholder. It will later explain the extraction and verification steps in
        more detail.
      </p>
    </section>
  );
}
