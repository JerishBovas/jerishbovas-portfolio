"use client";

import { skills } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SkillIcon } from "./ui/Icons";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills & technologies"
        description="The languages, frameworks and platforms I reach for to ship full-stack and mobile products."
      />

      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <StaggerItem key={group.name}>
            <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/30 to-cyan-500/20 text-brand-200 ring-1 ring-inset ring-white/10 transition-transform group-hover:scale-105">
                  <SkillIcon name={group.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{group.name}</h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[13px] text-white/70 transition-colors group-hover:border-white/15"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
