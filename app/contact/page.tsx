import Link from "next/link";
import { Header } from "@/components/Header";
import { SectionTitle } from "@/components/SectionTitle";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

export default function Contact() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
        <AnimateOnScroll>
          <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s just talk like real humans.
          </h1>
          <p className="mt-6 text-body text-lg leading-relaxed">
            I love meeting new people from different parts of the world and different backgrounds—it&apos;s
            always a chance to learn how others think and work.
          </p>
          <p className="mt-4 text-body text-lg leading-relaxed">
            I&apos;d love to chat. Please shoot me an email, or tell me how I can reach you—just to say
            <span className="font-semibold"> &quot;hi&quot;</span> or to ask
            <span className="font-semibold"> &quot;how&apos;s your day been?&quot;</span>
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-12">
          <SectionTitle className="mb-6">Contact</SectionTitle>
          <div className="space-y-5 rounded-xl border border-card bg-card p-6 shadow-sm">
            <p className="text-body">
              <span className="text-heading font-semibold">Email</span>
              <br />
              <a
                href="mailto:shailesh.entrant@gmail.com"
                className="mt-1 inline-block font-medium text-accent underline underline-offset-2 hover:no-underline"
              >
                shailesh.entrant@gmail.com
              </a>
            </p>
            <p className="text-body">
              <span className="text-heading font-semibold">LinkedIn</span>
              <br />
              <a
                href="https://www.linkedin.com/in/shailesh-entrant"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-medium text-accent underline underline-offset-2 hover:no-underline"
              >
                linkedin.com/in/shailesh-entrant
              </a>
            </p>
            <p className="text-body">
              <span className="text-heading font-semibold">Resume</span>
              <br />
              <Link
                href="/resume#download"
                className="mt-1 inline-block font-medium text-accent underline underline-offset-2 hover:no-underline"
              >
                Download PDF
              </Link>
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-12 rounded-xl border border-card bg-card/50 p-6">
          <p className="text-body italic leading-relaxed">
            I&apos;m based in the Charlotte metro area and always happy to connect—whether it&apos;s about
            ideas, projects, or just trading stories. Thank you for visiting; I look forward to
            hearing from you.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-10">
          <Link
            href="/resume#download"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-7 py-3 font-semibold shadow-sm"
          >
            Download my resume
            <span aria-hidden>↓</span>
          </Link>
        </AnimateOnScroll>
      </div>
    </>
  );
}
