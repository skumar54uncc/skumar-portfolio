import Image from "next/image";
import { Header } from "@/components/Header";
import { AnimateOnScroll, StaggerChildren, StaggerItem } from "@/components/AnimateOnScroll";
import { SectionTitle } from "@/components/SectionTitle";
import { certifications } from "@/lib/certifications";

export default function CertificationsPage() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <AnimateOnScroll>
          <div className="rounded-2xl border border-white/40 bg-white/10 p-6 text-center shadow-[0_18px_45px_rgba(15,23,42,0.18)] backdrop-blur-md dark:border-white/15 dark:bg-white/5">
            <p className="text-heading text-lg font-semibold sm:text-xl">
              Learning from real work, not just collecting certificates.
            </p>
            <p className="mt-3 text-body text-sm leading-relaxed opacity-90">
              <span className="italic">
                &quot;I&apos;ve learned far more from the work behind these than from the certificates
                themselves. What you can actually <span className="font-semibold not-italic">do</span> matters more than what&apos;s
                printed on a certificate — skills keep growing; certificates just capture a moment
                along the way.&quot;
              </span>
            </p>
          </div>

          <h1 className="mt-10 text-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Certifications
          </h1>
          <p className="mt-4 text-body text-lg leading-relaxed">
            A few of the certificates that reflect how I keep learning and sharpening my tools.
          </p>
        </AnimateOnScroll>

        <StaggerChildren className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.06}>
          {certifications.map((cert) => (
            <StaggerItem key={cert.id}>
              <article className="flex h-full items-start gap-4 rounded-xl border border-card bg-card p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-alt)]">
                  <Image
                    src={cert.icon}
                    alt={cert.issuer}
                    width={48}
                    height={48}
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-heading text-base font-semibold leading-snug">
                    {cert.title}
                  </h2>
                  <p className="mt-1 text-body text-sm opacity-90">
                    {cert.issuer} · {cert.issued}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-1 text-body text-xs opacity-80">
                      Credential ID <span className="font-mono">{cert.credentialId}</span>
                    </p>
                  )}
                  {cert.url && cert.url !== "#" && (
                    <p className="mt-2">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent text-sm font-medium underline underline-offset-2 hover:no-underline"
                      >
                        View certificate
                      </a>
                    </p>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </>
  );
}

