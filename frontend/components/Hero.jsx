import Image from "next/image";
import Link from "next/link";

export default function Hero({ headline, subheadline, ctaLabel, ctaHref, image, imageAlt = "" }) {
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {headline}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{subheadline}</p>
          <Link
            href={ctaHref}
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            {ctaLabel}
          </Link>
        </div>

        {image && (
          <Image
            src={image}
            alt={imageAlt}
            width={560}
            height={360}
            unoptimized
            priority
            className="h-auto w-full rounded-xl border border-slate-200 bg-white shadow-sm"
          />
        )}
      </div>
    </section>
  );
}
