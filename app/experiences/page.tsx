import Link from "next/link";
import { experiences } from "@/lib/experience";
import { Header } from "@/components/Header";
import { ExperienceLogo } from "@/components/ExperienceLogo";
import "./experiences-scroll.css";

export const metadata = {
  title: "Experience | Shailesh Kumar",
  description:
    "Work history: UNC Charlotte, Internet Removals, Entrant Solutions, Prayaas Digitech, and more. Automation, data, and operations roles.",
};

export default function ExperiencesPage() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-4xl px-6 py-10 sm:py-12">
        <div className="mb-8">
          <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Experience
          </h1>
          <p className="mt-6 max-w-2xl text-body text-lg leading-relaxed">
            Full work history—from founding a 500+ member organization and leading
            automation at scale to campus and operations roles.
          </p>
          <p className="mt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-accent font-semibold underline underline-offset-2 hover:no-underline"
            >
              ← Back to home
            </Link>
          </p>
        </div>
      </div>

      <section className="experiences-section" aria-label="Work history">
        <div className="experiences-container">
          <h2 className="experiences-title text-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Work history
          </h2>
          <div className="mt-12 space-y-10 sm:space-y-12">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="experience-card rounded-xl border border-card bg-card p-6 shadow-sm"
              >
                <div className="flex gap-4">
                  {exp.logo && (
                    <ExperienceLogo
                      src={`/experience/${exp.logo}`}
                      alt={exp.company}
                      size="sm"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-heading text-xl font-semibold">{exp.title}</h3>
                      <span className="text-body text-sm font-medium opacity-80">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-accent font-medium">{exp.company}</p>
                    {exp.location && (
                      <p className="mt-1 text-body text-sm opacity-80">{exp.location}</p>
                    )}
                    {exp.highlights.length > 0 && (
                      <ul className="mt-4 list-inside list-disc space-y-2 text-body text-sm leading-relaxed opacity-95">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
