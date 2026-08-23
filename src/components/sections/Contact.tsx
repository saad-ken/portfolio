"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { personal } from "@/lib/data";

const links = [
  { icon: GithubIcon, label: "GitHub", value: "@saad-ken", href: personal.github },
  { icon: LinkedinIcon, label: "LinkedIn", value: "Saad Siddiqui", href: personal.linkedin },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-120 w-240 -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <span className="section-label">06 · Contact</span>
          <h2 className="font-display mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Got a release that needs a <span className="gradient-text">quality gate</span>?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted md:text-lg">
            I&apos;m currently open to new opportunities in QA automation and SDET roles. Reach out —
            I usually reply within a day.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            as="button"
            onClick={copyEmail}
            className="bg-accent text-background"
          >
            {copied ? <Check size={16} /> : <Mail size={16} />}
            {copied ? "Copied to clipboard" : personal.email}
          </MagneticButton>
          <MagneticButton
            as="a"
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass text-foreground hover:border-accent/50"
          >
            Download Resume <ArrowUpRight size={16} />
          </MagneticButton>
        </Reveal>

        <Reveal delay={0.25} className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              data-cursor-hover
              whileHover={{ y: -4 }}
              className="glass group flex flex-col items-center gap-3 rounded-2xl px-6 py-7 transition-colors hover:border-accent/40"
            >
              <link.icon size={20} className="text-accent" />
              <div>
                <div className="text-xs text-muted">{link.label}</div>
                <div className="mt-0.5 text-sm font-medium text-foreground">{link.value}</div>
              </div>
            </motion.a>
          ))}
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-10 inline-flex items-center gap-2 text-xs text-muted">
            <Copy size={12} />
            Click the email button above to copy it instantly
          </div>
        </Reveal>
      </div>
    </section>
  );
}
