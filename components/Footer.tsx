import { ArrowUp } from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { SocialIcon } from "./ui/Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6">
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-semibold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-cyan-400 text-sm font-bold text-white">
                JB
              </span>
              {profile.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/50 text-pretty">
              {profile.role} based in {profile.location.split(",")[0]}. Always happy to chat about new projects and ideas.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/55 transition-all hover:border-white/25 hover:bg-white/5 hover:text-white"
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-white/55 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-white/55 transition-colors hover:text-white"
            >
              Email
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-white/60 transition-colors hover:border-white/25 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
