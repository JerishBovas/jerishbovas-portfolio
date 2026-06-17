"use client";

import { Briefcase, GraduationCap, BadgeCheck } from "lucide-react";
import { experience, education } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <SectionHeading
        eyebrow="Journey"
        title="Experience & education"
        description="Where I've worked and studied along the way."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        {/* Professional experience */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-white/50">
            <Briefcase className="h-4 w-4 text-brand-300" />
            Experience
          </h3>

          <Stagger className="relative">
            {/* Spine */}
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-400/60 via-white/10 to-transparent" />

            <ul className="space-y-5">
              {experience.map((job) => (
                <StaggerItem key={`${job.role}-${job.company}`}>
                  <li className="relative pl-8">
                    <span className="absolute left-0 top-2 z-10 grid h-[15px] w-[15px] place-items-center rounded-full bg-brand-500 ring-4 ring-[var(--color-ink)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.04] sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="font-display text-lg font-semibold text-white">{job.role}</h4>
                        <span className="font-mono text-xs text-white/45">{job.period}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-brand-200">
                        {job.company}
                        {job.location && <span className="text-white/40"> · {job.location}</span>}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {job.highlights.map((h, i) => (
                          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-white/60">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-400/70" />
                            <span className="text-pretty">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </StaggerItem>
              ))}
            </ul>
          </Stagger>
        </div>

        {/* Education & certifications */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-white/50">
            <GraduationCap className="h-4 w-4 text-brand-300" />
            Education & Certifications
          </h3>

          <Stagger className="space-y-4">
            {education.map((item) => (
              <StaggerItem key={`${item.title}-${item.org}`}>
                <div className="gradient-border rounded-2xl p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/30 to-cyan-500/20 text-brand-200 ring-1 ring-inset ring-white/10">
                      {item.kind === "certification" ? (
                        <BadgeCheck className="h-5 w-5" />
                      ) : (
                        <GraduationCap className="h-5 w-5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display text-[15px] font-semibold leading-snug text-white">{item.title}</h4>
                      <p className="mt-0.5 text-sm text-brand-200">{item.org}</p>
                      {item.detail && <p className="mt-1.5 text-xs text-white/45">{item.detail}</p>}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}

            <Reveal delay={0.1}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.02] px-5 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                View full résumé
                <span aria-hidden>↗</span>
              </a>
            </Reveal>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
