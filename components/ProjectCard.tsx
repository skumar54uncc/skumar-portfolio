"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-hover group flex flex-col rounded-xl border border-card bg-card shadow-sm overflow-hidden">
      {project.banner && (
        <div className="relative h-40 w-full shrink-0 overflow-hidden bg-[var(--bg-alt)]">
          <Image
            src={project.banner}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
        </div>
      )}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--accent)] to-[var(--divider)] dark:from-[var(--accent)] dark:to-[var(--subtitle)]" aria-hidden />
      <div className="flex flex-1 flex-col p-6">
        <span className="text-body text-xs font-semibold uppercase tracking-wider opacity-70">
          {project.category}
        </span>
        <h3 className="text-heading mt-2 font-semibold transition-colors">
          <Link
            href={`/projects/${project.slug}`}
            className="group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-body text-sm leading-relaxed opacity-95">
          {project.oneLiner}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-medium text-accent dark:bg-[#20B2AA]/15 dark:text-[#20B2AA]"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-accent text-sm font-semibold underline underline-offset-2 transition-colors hover:no-underline"
          >
            View case study
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </p>
      </div>
    </article>
  );
}
