import Link from "next/link";
import { projects } from "@/lib/projects";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/AnimateOnScroll";

export default function Projects() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <AnimateOnScroll>
        <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-6 max-w-3xl text-body text-lg leading-relaxed">
          The work below represents <strong>real-world products, business solutions, and
          impact-driven initiatives</strong>—automation systems, dashboards, data pipelines, and
          tools I&apos;ve designed, built, or led. Each project is framed around the{" "}
          <strong>problem, context, approach, and outcomes</strong> so you can quickly see how I
          think and what I deliver.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Automation & Workflows", "Dashboards & Analytics", "Data Pipelines & Validation", "Product & Tools"].map(
            (cat) => (
              <span
                key={cat}
                className="rounded-md bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-accent dark:bg-[#20B2AA]/15 dark:text-[#20B2AA]"
              >
                {cat}
              </span>
            )
          )}
        </div>
      </AnimateOnScroll>

      <StaggerChildren className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
        {projects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerChildren>

      <AnimateOnScroll className="mt-14 rounded-2xl border border-card bg-card/50 p-8 text-center">
        <p className="text-body text-lg leading-relaxed">
          Brainstorming more real-world projects and{" "}
          <em className="animated-underline">
            <span className="animated-underline__text">not just coding notebooks</span>
            <svg
              className="animated-underline__svg"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M 0,5 Q 55,-5 100,5" />
            </svg>
          </em>
          !
        </p>
        <p className="mt-3 text-body text-sm opacity-90">
          “The real learning starts where tutorials end and messy, real-world problems begin with decisions &amp; workflows.”
        </p>
        <p className="mt-5">
          <a
            href="mailto:shailesh.entrant@gmail.com"
            className="font-semibold text-accent underline underline-offset-2 hover:no-underline"
          >
            Wanna collaborate? Shoot me an email!
          </a>
        </p>
      </AnimateOnScroll>
    </div>
    </>
  );
}
