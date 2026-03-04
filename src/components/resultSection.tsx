import { Separator } from "@radix-ui/react-separator";

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4">
      <Separator className="flex-1" />
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
        {title}
      </span>
      <Separator className="flex-1" />
    </div>
  );
}

export default function ResultSection() {
  return (
    <section
      className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
      aria-label="Resultados da analise"
    >
        <SectionDivider title="Resultados"/>

    </section>
  );
}
