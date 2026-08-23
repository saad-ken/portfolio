"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { projects, personal } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          label="Projects"
          title="Frameworks & pipelines I've shipped."
          description="Selected automation work from my role at ZI Systech — built to be reusable, maintainable, and fast."
        />

        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <motion.div key={project.title} variants={staggerItem}>
              <TiltCard className="flex h-full flex-col p-8 md:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover
                    aria-label={`View ${project.title} on GitHub`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono rounded-full bg-white/5 px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
