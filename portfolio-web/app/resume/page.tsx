import Link from "next/link";
import { Header } from "@/components/Header";
import { SectionTitle } from "@/components/SectionTitle";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

export default function Resume() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <AnimateOnScroll>
        <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">Resume</h1>
        <p className="mt-4 text-body">
          A concise snapshot of my experience, education, and focus. For full context and project
          details, see{" "}
          <Link href="/projects" className="font-medium text-accent underline underline-offset-2 hover:no-underline">
            Projects
          </Link>{" "}
          and{" "}
          <Link href="/about" className="font-medium text-accent underline underline-offset-2 hover:no-underline">
            About
          </Link>
          .
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-10">
        <div id="download" className="rounded-xl border border-card bg-card p-6 shadow-sm">
          <a
            href="/resume.pdf"
            download="Shailesh-Kumar-Resume.pdf"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold shadow-sm"
          >
            Download PDF
            <span aria-hidden>↓</span>
          </a>
          <p className="mt-4 text-body text-sm opacity-90">
            Place your resume file at <code className="rounded bg-[var(--card-border)] px-1.5 py-0.5 text-xs">public/resume.pdf</code> to enable the download.
          </p>
        </div>
      </AnimateOnScroll>

      <section className="mt-14">
        <AnimateOnScroll>
          <SectionTitle className="mb-8">Career snapshot</SectionTitle>
        </AnimateOnScroll>
        <div className="space-y-8">
          <AnimateOnScroll delay={0.05}>
            <div className="rounded-xl border border-card bg-card/50 p-6">
              <h3 className="text-heading font-semibold">Current</h3>
              <p className="mt-2 text-body leading-relaxed">
                MS in Computer Science (Data Science), UNC Charlotte · Global Niner, Center for
                Graduate Life and Learning (automation, reporting, Tableau).
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <div className="rounded-xl border border-card bg-card/50 p-6">
              <h3 className="text-heading font-semibold">Experience highlights</h3>
              <p className="mt-2 text-body leading-relaxed">
                Founder & Head of Support Operations, Entrant Solutions (500+ members) · Support
                Systems & Automation Engineer, Internet Removals · Data Analyst, Prayaas Digitech
                · Communications Assistant, CCI.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <div className="rounded-xl border border-card bg-card/50 p-6">
              <h3 className="text-heading font-semibold">Impact</h3>
              <p className="mt-2 text-body leading-relaxed">
                60–90% reduction in manual effort in multiple roles; Python, SQL, Tableau, Power BI,
                validation, automation.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <AnimateOnScroll className="mt-12">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-2 hover:no-underline"
        >
          Get in touch
          <span aria-hidden>→</span>
        </Link>
      </AnimateOnScroll>
    </div>
    </>
  );
}
