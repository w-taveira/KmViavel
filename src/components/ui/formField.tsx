import Input from "./input";
import Label from "./label";

interface FormFieldInput {
  label: string;
  id: string;
  suffix?: string;
  hint?: string;
}

export default function FormField({
  label,
  id,
  suffix,
  hint,
  ...props
}: FormFieldInput & React.ComponentProps<"input">) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-foreground/80 text-sm">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type="number"
          min="0"
          step="any"
          className="pr-12"
          {...props}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}
