"use client";

import { Check } from "lucide-react";
import { about, profile } from "@/lib/data";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <SectionHeading eyebrow="About me" title="A developer who sweats the details" />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        {/* Prose */}
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-white/70 text-pretty">{p}</p>
            </Reveal>
          ))}
        </div>

        {/* Highlights card */}
        <Reveal delay={0.1}>
          <div className="gradient-border rounded-2xl p-6 sm:p-7">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/50">
              What I bring
            </h3>
            <ul className="mt-5 space-y-3.5">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[15px] text-white/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                    <Check className="h-3 w-3" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-white/10 pt-5">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
              >
                Download résumé
                <span aria-hidden>↓</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
