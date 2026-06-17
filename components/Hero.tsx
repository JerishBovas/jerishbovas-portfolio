"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { SocialIcon } from "./ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl">
        {/* Availability badge */}
        {profile.available && (
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 glass px-3.5 py-1.5 text-xs font-medium text-white/75">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availabilityNote}
            </span>
          </motion.div>
        )}

        {/* Name */}
        <motion.h1
          variants={item}
          className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          <span className="block text-white/60 text-2xl font-medium tracking-normal sm:text-3xl">
            Hi, I&apos;m
          </span>
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        {/* Role + tagline */}
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-balance text-xl font-medium text-white/85 sm:text-2xl"
        >
          {profile.role} — {profile.tagline}
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-white/55 text-pretty">
          {profile.intro}
        </motion.p>

        {/* Meta row */}
        <motion.div variants={item} className="mt-6 flex items-center gap-2 text-sm text-white/50">
          <MapPin className="h-4 w-4 text-brand-300" />
          {profile.location}
        </motion.div>

        {/* CTAs */}
        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 glass px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
          >
            Get in touch
          </a>

          {/* Socials */}
          <div className="ml-1 flex items-center gap-1">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white/60 transition-all hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <SocialIcon name={s.icon} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.dl
          variants={item}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-white/[0.03] px-5 py-5">
              <dt className="font-display text-3xl font-bold text-white">{s.value}</dt>
              <dd className="mt-1 text-xs leading-snug text-white/50">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70 md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
