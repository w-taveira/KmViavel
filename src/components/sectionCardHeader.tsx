import { CardDescription, CardHeader, CardTitle } from "./ui/card";

interface SectionCardHeaderProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function SectionCardHeader({
  icon,
  title,
  description,
}: SectionCardHeaderProps) {
  return (
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          {icon}
        </div>
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </div>
    </CardHeader>
  );
}
