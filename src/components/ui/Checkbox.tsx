import { cn } from "@/lib/utils";

export function Checkbox({
  label,
  className,
  ...props
}: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className={cn("flex items-start gap-3", className)}>
      <input type="checkbox" className="accent-flame size-[22px]" {...props} />
      {label}
    </label>
  );
}
