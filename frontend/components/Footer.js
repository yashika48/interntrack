import Link from "next/link";

const social = [
  { label: "GitHub", short: "GH", href: "https://github.com/yashika48/interntrack" },
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com" },
  { label: "X", short: "X", href: "https://x.com" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 md:flex-row md:justify-between">
        <div className="flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>
        <p>© 2026 InternTrack</p>
        <div className="flex gap-3">
          {social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-700 text-sm font-bold"
            >
              {item.short}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
