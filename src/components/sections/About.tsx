"use client";

import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, staggerItem } from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import { personal, stats } from "@/lib/data";
import { motion } from "framer-motion";

const pillars = [
  "Playwright & Selenium automation architecture",
  "CI/CD pipeline integration (Jenkins, Docker, Azure)",
  "API contract testing with Rest Assured & Postman",
  "Cross-platform QA across web, Android & iOS",
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          label="About"
          title="Quality isn't a phase. It's how I build."
          description="A closer look at how I think about testing, automation, and shipping software people can trust."
        />

        <Reveal className="mb-12 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="glow-border glass relative h-32 w-32 shrink-0 overflow-hidden rounded-3xl sm:h-36 sm:w-36">
            <img
              src={personal.photoUrl}
              alt={personal.name}
              className="h-full w-full object-cover"
              style={{
                objectPosition: "50% 15%",
                filter: "saturate(0.9) contrast(1.05) brightness(0.96)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 120% at 50% 0%, transparent 50%, color-mix(in srgb, var(--background) 60%, transparent) 100%)",
              }}
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="section-label">Hey, I&apos;m Saad</p>
            <p className="font-display mt-2 text-xl font-semibold text-foreground sm:text-2xl">
              The person behind the test reports.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-14 md:grid-cols-5 md:gap-8">
          <Reveal className="md:col-span-3" delay={0.05}>
            <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
              {personal.summary}
            </p>

            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((item) => (
                <motion.div
                  key={item}
                  variants={staggerItem}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-white/2 p-4"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-sm text-muted">{item}</span>
                </motion.div>
              ))}
            </RevealGroup>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.15}>
            <div className="glow-border glass grid h-full grid-cols-2 gap-6 rounded-3xl p-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
