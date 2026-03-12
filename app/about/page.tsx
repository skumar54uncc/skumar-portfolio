import Link from "next/link";
import { Header } from "@/components/Header";
import { SectionTitle } from "@/components/SectionTitle";
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/AnimateOnScroll";

const journey = [
  { place: "Charlotte, NC", role: "MS CS (Data Science) · Global Niner, CGLL", org: "UNC Charlotte" },
  { place: "Singapore", role: "Support Systems & Automation Engineer", org: "Internet Removals" },
  { place: "India / Remote", role: "Founder & Head of Support Operations", org: "Entrant Solutions (500+)" },
  { place: "Hyderabad", role: "Data Analyst (Operations & Reporting)", org: "Prayaas Digitech" },
];

const strengths = [
  { title: "Execution", desc: "I ship. Pipelines, dashboards, validation logic, and workflows in production." },
  { title: "Communication", desc: "Translate between technical implementation and business impact." },
  { title: "Ownership", desc: "Accountable for outcomes—from KPI design to rollout and iteration." },
  { title: "Range", desc: "Campus, startup, and enterprise; remote and in-person; US and international." },
];

export default function About() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <AnimateOnScroll>
        <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">About Me</h1>
        <p className="mt-8 text-body text-lg leading-relaxed">
          I&apos;m a technology and data professional with a track record of{" "}
          <strong>designing, implementing, and scaling</strong> analytics-driven and automation-first
          systems—in graduate programs, global operations, and distributed teams. I founded and
          operated a services-based organization supporting <strong>500+ professionals</strong>,
          and I&apos;ve since focused on building systems that make operations more reliable,
          efficient, and measurable.
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-16">
        <SectionTitle className="mb-6">My story</SectionTitle>
        <p className="text-body leading-relaxed">
          My path has taken me from <strong>India to Australia, Singapore, and now Charlotte</strong>,
          where I&apos;m completing my <strong>MS in Computer Science (Data Science)</strong> at UNC
          Charlotte. Along the way, I&apos;ve worked as a{" "}
          <strong>Support Systems & Automation Engineer</strong> at Internet Removals (Singapore), a{" "}
          <strong>Data Analyst</strong> at Prayaas Digitech, and in{" "}
          <strong>communications and operations</strong> at UNC Charlotte&apos;s College of Computing
          and Informatics and Center for Graduate Life and Learning.
        </p>
        <p className="mt-5 text-body leading-relaxed">
          At <strong>Entrant Solutions</strong>, I led the design and implementation of scalable,
          automation-first workflows and data-driven operational systems. That experience taught me
          how to balance <strong>entrepreneurial speed</strong> with the{" "}
          <strong>structure and discipline</strong> that enterprise and institutional environments
          require—and how to translate business and operational requirements into technical
          solutions that stick.
        </p>
      </AnimateOnScroll>

      <section className="mt-16">
        <AnimateOnScroll>
          <SectionTitle className="mb-8">Journey at a glance</SectionTitle>
        </AnimateOnScroll>
        <StaggerChildren className="space-y-4" staggerDelay={0.06}>
          {journey.map((item) => (
            <StaggerItem key={item.org}>
              <div className="card-hover rounded-xl border border-card bg-card p-5 shadow-sm">
                <p className="text-heading font-semibold">{item.org}</p>
                <p className="mt-1 text-body text-sm">{item.role}</p>
                <p className="mt-1 text-body text-xs opacity-80">{item.place}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      <AnimateOnScroll className="mt-16">
        <SectionTitle className="mb-6">How I think about problems</SectionTitle>
        <p className="text-body leading-relaxed">
          I start with <strong>outcomes</strong>: what needs to be more reliable, faster, or better
          measured? Then I work backward to <strong>data, automation, and tooling</strong>. I prefer
          to own initiatives end-to-end—requirements, design, implementation, validation, and
          adoption—so that nothing gets lost in handoffs. I&apos;m comfortable with ambiguity and
          with working across technical and non-technical stakeholders to align on scope and
          success.
        </p>
      </AnimateOnScroll>

      <section className="mt-16">
        <AnimateOnScroll>
          <SectionTitle className="mb-8">What I bring to teams</SectionTitle>
        </AnimateOnScroll>
        <StaggerChildren className="grid gap-4 sm:grid-cols-2" staggerDelay={0.06}>
          {strengths.map((item) => (
            <StaggerItem key={item.title}>
              <div className="rounded-xl border border-card bg-card/50 p-5">
                <h3 className="text-heading font-semibold">{item.title}</h3>
                <p className="mt-2 text-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      <AnimateOnScroll className="mt-16">
        <SectionTitle className="mb-6">Where I thrive</SectionTitle>
        <p className="text-body leading-relaxed">
          I do my best work when <strong>technology and data are central to the mission</strong>,
          when there&apos;s room to <strong>own meaningful scope</strong>, and when the team values{" "}
          <strong>clarity, measurement, and follow-through</strong>. I&apos;m looking for full-time
          roles in <strong>AI, data, analytics, automation, and digital transformation</strong>—
          especially where my mix of scale experience, technical depth, and communication can add
          value from day one.
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-16 flex flex-wrap gap-4">
        <Link
          href="/projects"
          className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold shadow-sm"
        >
          See what I&apos;ve built
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/contact"
          className="btn-secondary inline-flex min-h-[48px] items-center justify-center rounded-lg px-7 py-3 font-semibold"
        >
          Get in touch
        </Link>
      </AnimateOnScroll>
    </div>
    </>
  );
}
