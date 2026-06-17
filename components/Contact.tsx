"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send, Loader2, Check, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import { emailjsConfig, emailjsReady } from "@/lib/emailjs";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SocialIcon } from "./ui/Icons";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    // If EmailJS isn't fully configured, fall back to the visitor's mail client.
    if (!emailjsReady) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        { name: form.name, email: form.email, message: form.message },
        { publicKey: emailjsConfig.publicKey }
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-brand-400/60 focus:bg-white/[0.05]";

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <div className="overflow-hidden rounded-3xl border border-white/10 glass">
        <div className="grid gap-0 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: invitation */}
          <div className="relative border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-brand-600/30 blur-3xl" />
            <div className="relative">
              <SectionHeading eyebrow="Contact" title="Let's build something" />
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/60 text-pretty">
                Have a project in mind, a role to fill, or just want to say hi? My inbox is always open — I&apos;ll get back to you as soon as I can.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-brand-200">
                    <Mail className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-sm font-medium">{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                  className="group flex items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-brand-200">
                    <Phone className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-sm font-medium">{profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-white/80">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-brand-200">
                    <MapPin className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-sm font-medium">{profile.location}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2">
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
            </div>
          </div>

          {/* Right: form */}
          <div className="p-8 sm:p-10">
            <Reveal>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-white/55">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Doe"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-white/55">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-white/55">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me a bit about what you're working on…"
                    className={`${field} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      Sending… <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : status === "success" ? (
                    <>
                      Message sent <Check className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {status === "success" && (
                  <p className="text-sm text-emerald-400">Thanks! I&apos;ll get back to you soon.</p>
                )}
                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please email me directly at{" "}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>
                    .
                  </p>
                )}
                {status === "idle" && (
                  <p className="flex items-center gap-1.5 pt-1 text-xs text-white/40">
                    Prefer email? Write to me directly
                    <a href={`mailto:${profile.email}`} className="inline-flex items-center text-brand-300 hover:text-brand-200">
                      here <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
