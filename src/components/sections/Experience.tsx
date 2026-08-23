"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Experience"
          title="Where I've put quality to work."
          description="Three years of turning fragile releases into ones teams can ship with confidence."
        />

        <div className="relative">
          <div className="absolute left-[15px] top-2 hidden h-full w-px bg-border sm:block md:left-[19px]" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[15px] top-2 hidden h-full w-px bg-linear-to-b from-accent via-accent-2 to-transparent sm:block md:left-[19px]"
          />

          <div className="space-y-16">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -48 : 48, y: 24 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative pl-0 sm:pl-14 md:pl-16">
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 14 }}
                    className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-background sm:flex md:h-10 md:w-10"
                  >
                    <Briefcase size={14} className="text-accent" />
                  </motion.div>

                  <div className="glass rounded-3xl p-7 md:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-accent">{job.company}</p>
                      </div>
                      <span className="font-mono rounded-full border border-border px-3 py-1 text-xs text-muted">
                        {job.period}
                      </span>
                    </div>

                    <motion.ul
                      className="mt-6 space-y-3"
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.3 }}
                    >
                      {job.points.map((point) => (
                        <motion.li
                          key={point}
                          variants={staggerItem}
                          className="flex gap-3 text-sm leading-relaxed text-muted md:text-base"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {point}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
