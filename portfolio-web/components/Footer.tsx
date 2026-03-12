import Link from "next/link";

const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-card bg-[var(--divider)]/15">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="text-heading font-bold">Shailesh Kumar</p>
            <p className="mt-1 text-body text-sm opacity-90">
              Technology & Data Professional · MS CS (Data Science)
            </p>
          </div>
          <nav className="flex flex-col gap-2" aria-label="Footer">
            {mainLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-body text-sm font-medium transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div>
            <p className="text-heading text-sm font-semibold">Connect</p>
            <a
              href="https://www.linkedin.com/in/shailesh-entrant"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-body text-sm font-medium text-accent transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              LinkedIn
            </a>
            <Link
              href="/resume#download"
              className="mt-1 block text-body text-sm font-medium text-accent transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Resume (PDF)
            </Link>
          </div>
        </div>
        <p className="mt-10 border-t border-card pt-8 text-center text-body text-sm opacity-80">
          Charlotte Metro · UNC Charlotte · Open to full-time roles in AI, data, analytics & automation
        </p>
      </div>
    </footer>
  );
}
