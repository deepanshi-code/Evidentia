import Image from "next/image";
import Link from "next/link";

export default function Card({ title, description, image, action }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {image && (
        <Image
          src={image}
          alt=""
          width={400}
          height={200}
          unoptimized
          className="h-40 w-full bg-slate-100 object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
        {action && (
          <Link
            href={action.href}
            className="mt-4 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
          >
            {action.label} →
          </Link>
        )}
      </div>
    </article>
  );
}
