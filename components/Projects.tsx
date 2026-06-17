"use client";

import { projects } from "@/lib/data";
import type { Project } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { LinkIcon } from "./ui/Icons";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7">
      {/* Accent glow */}
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
      />

      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/45">
          <span className={`h-2 w-2 rounded-full bg-gradient-to-br ${project.accent}`} />
          {project.category}
        </span>
        <div className="flex items-center gap-2">
          {project.highlight && (
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
              {project.highlight}
            </span>
          )}
          {project.featured && (
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-200">
              Featured
            </span>
          )}
        </div>
      </div>

      <h3 className="relative mt-4 font-display text-xl font-bold text-white">{project.title}</h3>

      <p className="relative mt-2 text-sm font-medium text-white/70">{project.blurb}</p>
      <p className="relative mt-3 text-sm leading-relaxed text-white/50 text-pretty">{project.description}</p>

      {/* Bottom block — pinned so equal-height cards stay aligned */}
      <div className="relative mt-auto pt-6">
        {/* Tech tags */}
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-white/60"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* Links */}
        {project.links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-white/75 transition-all hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
              >
                <LinkIcon name={link.kind} className="h-3.5 w-3.5" />
                {link.label}
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <span className="text-xs font-medium text-white/35">Private / client project</span>
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've built"
          description="A mix of native apps, web platforms and back-end services. More on my GitHub."
        />
        <Reveal>
          <a
            href="https://github.com/JerishBovas"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
          >
            All projects on GitHub →
          </a>
        </Reveal>
      </div>

      {/* Single uniform two-column grid — rows stretch to equal height */}
      <Stagger className="mt-12 grid items-stretch gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <StaggerItem key={p.title} className="h-full">
            <ProjectCard project={p} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
