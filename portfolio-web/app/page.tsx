import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { education } from "@/lib/education";
import { getMajorExperiences } from "@/lib/experience";
import { skillGroups } from "@/lib/skills";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { EducationLogo } from "@/components/EducationLogo";
import { ExperienceLogo } from "@/components/ExperienceLogo";
import { ParallaxHero } from "@/components/ParallaxHero";
import { Header } from "@/components/Header";
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Shailesh Kumar | Data Science, AI & Automation | UNC Charlotte MS CS",
  description:
    "Shailesh Kumar—Technology & Data Professional: AI, Data Science, Analytics & Automation. MS Computer Science (Data Science) at UNC Charlotte. Founder of 500+ member org. Python, SQL, Tableau. Full-time roles in data & digital transformation.",
  keywords: [
    "Shailesh Kumar",
    "Data Science",
    "AI",
    "Automation",
    "Analytics",
    "UNC Charlotte",
    "MS Computer Science",
    "Python",
    "SQL",
    "Tableau",
    "Data Pipelines",
    "Digital Transformation",
    "Charlotte",
  ],
  openGraph: {
    title: "Shailesh Kumar | Data Science, AI & Automation Professional",
    description: "Technology & data professional: AI, analytics, automation. MS CS (Data Science) at UNC Charlotte. Building scalable data-driven systems.",
  },
};

export default function Home() {
  const featured = getFeaturedProjects();
  const majorExperiences = getMajorExperiences();

  return (
    <>
      <ParallaxHero />
      <div className="content-bridge" aria-hidden />
      <Header />

      {/* 1. Summary — eye-catching, SEO-rich */}
      <section className="hero-pattern py-12 sm:py-16 md:py-20" aria-label="Summary">
        <div className="mx-auto max-w-5xl px-6">
          <AnimateOnScroll>
            <p className="text-accent text-sm font-semibold uppercase tracking-widest">
              Technology & Data Professional
            </p>
            <h1 className="text-heading mt-4 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
              From Building a 500+ Person Organization to Automating Operations at Scale
            </h1>
            <p className="mt-6 max-w-2xl text-body text-lg leading-relaxed opacity-95">
              I am a <strong>technology and data professional</strong> with experience designing, implementing, and scaling{" "}
              <strong>analytics-driven and automation-first systems</strong> across operations, platforms, and distributed teams.
              I founded and operated a services-based technology organization supporting a global workforce of{" "}
              <strong>500+ professionals</strong>. My work sits at the intersection of{" "}
              <strong>AI, data analytics, automation, and systems design</strong>—with hands-on experience in{" "}
              <strong>Python, SQL, APIs, dashboards, and operational analytics</strong>. I bring an entrepreneurial mindset
              grounded in execution and accountability, and I am currently pursuing an{" "}
              <strong>MS in Computer Science (Data Science) at UNC Charlotte</strong>, seeking full-time roles in{" "}
              <strong>AI, data, analytics, automation, and digital transformation</strong> where technology and data are core drivers of impact.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold shadow-sm"
              >
                View My Work
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/resume#download"
                className="btn-secondary inline-flex min-h-[48px] items-center justify-center rounded-lg px-7 py-3 font-semibold"
              >
                Download Resume
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 2. Education — horizontal stack, responsive */}
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10" aria-label="Education">
        <div className="mx-auto max-w-5xl px-6">
          <AnimateOnScroll>
            <SectionTitle className="mb-8">Education</SectionTitle>
          </AnimateOnScroll>
          <StaggerChildren
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
            staggerDelay={0.06}
          >
            {education.map((edu) => (
              <StaggerItem key={edu.institution}>
                <div className="card-hover flex h-full flex-col rounded-2xl border border-card bg-card p-6 shadow-sm transition-shadow sm:p-7">
                  <div className="flex justify-center">
                    {edu.logo ? (
                      <EducationLogo src={`/education/${edu.logo}`} alt={edu.institution} />
                    ) : (
                      <div className="flex min-h-[88px] min-w-[88px] items-center justify-center overflow-hidden rounded-2xl bg-[var(--bg-alt)]">
                        <span className="text-heading text-3xl font-bold opacity-30" aria-hidden>
                          {edu.institution.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-heading mt-5 text-base font-semibold leading-snug sm:text-lg">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-accent text-sm font-medium">{edu.institution}</p>
                  {(edu.period || edu.location) && (
                    <p className="mt-2 text-body text-sm leading-relaxed opacity-85">
                      {[edu.period, edu.location].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* 3. Major Work experiences + button to all */}
      <section className="bg-page-alt/50 pt-8 pb-16 sm:pt-10 sm:pb-20" aria-label="Experience">
        <div className="mx-auto max-w-5xl px-6">
          <AnimateOnScroll>
            <SectionTitle className="mb-8">Major Work Experience</SectionTitle>
          </AnimateOnScroll>
          <StaggerChildren className="space-y-6" staggerDelay={0.06}>
            {majorExperiences.map((exp) => (
              <StaggerItem key={exp.id}>
                <article className="rounded-xl border border-card bg-card p-6 shadow-sm">
                  <div className="flex gap-4">
                    {exp.logo && (
                      <ExperienceLogo
                        src={`/experience/${exp.logo}`}
                        alt={exp.company}
                        size="md"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-heading text-lg font-semibold">{exp.title}</h3>
                        <span className="text-body text-sm font-medium opacity-80">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-accent font-medium">{exp.company}</p>
                      {exp.location && (
                        <p className="mt-1 text-body text-sm opacity-80">{exp.location}</p>
                      )}
                      <ul className="mt-4 list-inside list-disc space-y-1.5 text-body text-sm leading-relaxed opacity-95">
                        {exp.highlights.slice(0, 3).map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
          <AnimateOnScroll className="mt-8 text-center">
            <Link
              href="/experiences"
              className="btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold"
            >
              View all Experiences
              <span aria-hidden>→</span>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 4. Projects — 3 featured + button to projects page */}
      <section className="py-16 sm:py-20" aria-label="Projects">
        <div className="mx-auto max-w-5xl px-6">
          <AnimateOnScroll>
            <SectionTitle className="mb-4">Projects</SectionTitle>
            <p className="mt-2 max-w-2xl text-body">
              Selected work—automation, dashboards, data pipelines, and product tools.
            </p>
          </AnimateOnScroll>
          <StaggerChildren className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {featured.slice(0, 3).map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerChildren>
          <AnimateOnScroll className="mt-10 text-center">
            <Link
              href="/projects"
              className="btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold"
            >
              Show more projects
              <span aria-hidden>→</span>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 5. Skills */}
      <section className="bg-page-alt/50 py-16 sm:py-20" aria-label="Skills">
        <div className="mx-auto max-w-5xl px-6">
          <AnimateOnScroll>
            <SectionTitle className="mb-8">Skills</SectionTitle>
          </AnimateOnScroll>
          <StaggerChildren className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.06}>
            {skillGroups.map((group) => (
              <StaggerItem key={group.title}>
                <div className="rounded-xl border border-card bg-card p-6 shadow-sm">
                  <h3 className="text-heading text-sm font-semibold uppercase tracking-wider opacity-90">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-body text-sm leading-relaxed">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-pattern border-t border-card py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <AnimateOnScroll>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <span className="section-title-accent mx-auto mt-2" aria-hidden />
            <p className="mt-6 text-body leading-relaxed">
              I love chatting with people from different places and backgrounds—it&apos;s always a chance
              to learn how others think and work. If you&apos;d like to talk about ideas, projects, or just
              say <span className="font-semibold">&quot;how&apos;s your day been?&quot;</span>, I&apos;d be happy to hear from you.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold shadow-sm"
              >
                Get in touch
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/resume#download"
                className="btn-secondary inline-flex min-h-[48px] items-center justify-center rounded-lg px-7 py-3 font-semibold"
              >
                Download resume
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
