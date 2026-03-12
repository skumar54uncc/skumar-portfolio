import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { getProjectBySlug, projects } from "@/lib/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const sections = [
    { title: "Problem / opportunity", content: project.problem },
    { title: "Context", content: project.context },
    { title: "My role", content: project.role },
    { title: "Approach", content: project.approach },
    { title: "Execution", content: project.execution },
    { title: "Outcomes", content: project.outcomes },
    project.challenges && { title: "Challenges & decisions", content: project.challenges },
    project.lessons && { title: "Lessons learned", content: project.lessons },
    project.nextSteps && { title: "Next steps / future", content: project.nextSteps },
  ].filter(Boolean) as { title: string; content: string }[];

  return (
    <>
      <Header />
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-accent text-sm font-semibold underline underline-offset-2 hover:no-underline"
      >
        ← All projects
      </Link>

      <div className="mt-8">
        <span className="text-body text-xs font-semibold uppercase tracking-wider opacity-70">
          {project.category}
        </span>
        <h1 className="text-heading mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        {project.period && (
          <p className="mt-2 text-body text-sm opacity-80">{project.period}</p>
        )}
        {project.associatedWith && (
          <p className="mt-1 text-body text-sm opacity-80">
            Associated with {project.associatedWith}
          </p>
        )}
        <p className="mt-4 text-body text-lg leading-relaxed opacity-95">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--accent)]/10 px-2.5 py-1 text-sm font-medium text-accent dark:bg-[#20B2AA]/15 dark:text-[#20B2AA]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {project.banner && (
        <div className="mt-6 overflow-hidden rounded-xl border border-card bg-card/30">
          <Image
            src={project.banner}
            alt=""
            width={800}
            height={400}
            className="h-auto w-full object-cover"
            unoptimized
          />
        </div>
      )}

      {project.links && project.links.length > 0 && (
        <section className="mt-8 rounded-xl border border-card bg-card/50 p-6">
          <h2 className="text-heading text-sm font-bold uppercase tracking-wider opacity-90">
            Links
          </h2>
          <div className="mt-4 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url || "#"}
                target={link.url?.startsWith("http") ? "_blank" : undefined}
                rel={link.url?.startsWith("http") ? "noreferrer noopener" : undefined}
                className="flex items-center gap-3 rounded-lg border border-card bg-card p-3 transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
              >
                {link.banner && (
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-[var(--bg-alt)]">
                    <Image
                      src={link.banner}
                      alt=""
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </span>
                )}
                <span className="text-accent font-medium">{link.label}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="mt-4 h-1 w-12 rounded-full bg-[var(--accent)]" aria-hidden />

      <div className="mt-12 space-y-8">
        <section className="rounded-xl border border-card bg-card/50 p-6">
          <h2 className="text-heading text-sm font-bold uppercase tracking-wider opacity-90">
            Tools & stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <li
                key={t}
                className="rounded-md bg-[var(--card-border)]/50 px-3 py-1.5 text-body text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        {sections.map(({ title, content }) => (
          <section key={title} className="rounded-xl border border-card bg-card/30 p-6">
            <h2 className="text-heading font-semibold">{title}</h2>
            <p className="mt-3 text-body leading-relaxed">{content}</p>
          </section>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-6 border-t border-card pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-2 hover:no-underline"
        >
          ← Back to projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-2 hover:no-underline"
        >
          Get in touch →
        </Link>
      </div>
    </div>
    </>
  );
}
