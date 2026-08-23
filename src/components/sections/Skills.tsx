"use client";

import { motion } from "framer-motion";
import { Boxes, Code2, Layout, Wrench, Target } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { skillGroups } from "@/lib/data";

const icons = [Boxes, Code2, Layout, Wrench, Target];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Skills"
          title="The toolkit behind every release."
          description="From framework architecture to the pipeline that runs it on every commit."
        />

        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div key={group.title} variants={staggerItem}>
                <TiltCard className="h-full p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{group.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono rounded-full border border-border bg-white/2 px-3 py-1.5 text-xs text-foreground/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
