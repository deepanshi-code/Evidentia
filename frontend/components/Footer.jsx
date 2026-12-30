import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Contact" },
];

// Simple line icons. Each "path" is drawn on a 24x24 grid.
const socials = [
  {
    label: "Source code on GitHub",
    href: "https://github.com/deepanshi-code/Evidentia",
    path: "M8 6l-6 6 6 6M16 6l6 6-6 6",
  },
  {
    label: "Email",
    href: "#",
    path: "M3 6h18v12H3zM3 7l9 6 9-6",
  },
  {
    label: "Share",
    href: "#",
    path: "M6 12a2 2 0 1 0 0 .01M18 6a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01M8 11l8-4M8 13l8 4",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 md:flex-row md:justify-between">
        <p className="text-center">
          © 2026 Evidentia. A TBI-GEU internship project.
        </p>

        <ul className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="hover:text-slate-900">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex gap-3">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
