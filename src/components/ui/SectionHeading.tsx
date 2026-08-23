import { Reveal } from "@/components/ui/Reveal";

export default function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex items-center gap-3">
        <span className="section-label">{index}</span>
        <span className="h-px flex-1 max-w-16 bg-border" />
        <span className="section-label">{label}</span>
      </div>
      <h2 className="font-display mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base text-muted md:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
