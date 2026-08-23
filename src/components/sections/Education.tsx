"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { education, activities } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" label="Education" title="Foundations & continuous learning." />

        <div className="grid gap-14 md:grid-cols-5 md:gap-10">
          <RevealGroup className="space-y-4 md:col-span-3">
            {education.map((edu) => (
              <motion.div
                key={edu.degree}
                variants={staggerItem}
                className="glass flex items-start gap-4 rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-muted">{edu.year}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {edu.school} · {edu.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </RevealGroup>

          <RevealGroup className="space-y-4 md:col-span-2">
            <h3 className="section-label mb-2">Certifications & Activities</h3>
            {activities.map((a) => (
              <motion.div
                key={a.title}
                variants={staggerItem}
                className="glass flex items-center gap-4 rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-2/10 text-accent-2">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{a.title}</h4>
                  <p className="text-sm text-muted">{a.org}</p>
                </div>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
