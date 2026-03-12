import { Header } from "@/components/Header";
import { SectionTitle } from "@/components/SectionTitle";
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/AnimateOnScroll";

const campusRoles = [
  {
    title: "Graduate Life & Community",
    org: "Center for Graduate Life & Learning (CGLL)",
    description:
      "Supporting workshops, communication, and community-building for graduate students — from logistics and messaging to making events feel welcoming and useful.",
  },
  {
    title: "College of Computing & Informatics",
    org: "UNC Charlotte CCI",
    description:
      "Blending analytics, operations, and communication work across events and initiatives that connect students, staff, and industry partners.",
  },
];

const campusSnapshots = [
  {
    title: "Data & dashboards on campus",
    description:
      "From competition dashboards to participation reports, I’ve used data to help faculty and staff see trends more clearly and make decisions faster.",
  },
  {
    title: "Building systems, not just one-off tasks",
    description:
      "Where possible, I turned repeating tasks into simple systems — templates, automations, and checklists that made the next run smoother for everyone involved.",
  },
  {
    title: "People first",
    description:
      "The most rewarding part has been the people: listening to what students and staff actually need and then adjusting the tools, processes, or communication to match.",
  },
];

export default function UncCharlotteLifePage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <AnimateOnScroll>
          <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Life at UNC Charlotte
          </h1>
          <p className="mt-6 text-body text-lg leading-relaxed">
            UNC Charlotte has been more than a campus for me — it&apos;s where I mixed{" "}
            <strong>graduate studies, campus work, and community</strong> into one experience.
            Below are a few snapshots of what that&apos;s looked like in practice.
          </p>
        </AnimateOnScroll>

        <section className="mt-16">
          <AnimateOnScroll>
            <SectionTitle className="mb-6">Campus roles & contributions</SectionTitle>
          </AnimateOnScroll>
          <StaggerChildren className="space-y-4" staggerDelay={0.07}>
            {campusRoles.map((role) => (
              <StaggerItem key={role.title}>
                <article className="card-hover rounded-xl border border-card bg-card p-5 shadow-sm">
                  <h2 className="text-heading font-semibold">{role.title}</h2>
                  <p className="mt-1 text-body text-sm font-medium opacity-90">{role.org}</p>
                  <p className="mt-3 text-body text-sm leading-relaxed">{role.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        <section className="mt-16">
          <AnimateOnScroll>
            <SectionTitle className="mb-6">How campus shaped my work</SectionTitle>
          </AnimateOnScroll>
          <StaggerChildren className="grid gap-4 sm:grid-cols-2" staggerDelay={0.07}>
            {campusSnapshots.map((item) => (
              <StaggerItem key={item.title}>
                <article className="rounded-xl border border-card bg-card/60 p-5">
                  <h3 className="text-heading text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-body text-sm leading-relaxed">{item.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        <AnimateOnScroll className="mt-16">
          <SectionTitle className="mb-4">Want to see the work behind it?</SectionTitle>
          <p className="text-body leading-relaxed">
            If you&apos;re curious about the specific dashboards, automations, and systems I built
            during my time at UNC Charlotte, you can explore them in more detail on the{" "}
            <a href="/projects" className="text-[var(--accent)] underline-offset-4 hover:underline">
              Projects
            </a>{" "}
            and{" "}
            <a
              href="/experiences"
              className="text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Experiences
            </a>{" "}
            pages.
          </p>
        </AnimateOnScroll>
      </main>
    </>
  );
}

