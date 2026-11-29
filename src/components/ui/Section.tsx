import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const sectionVariants = cva("", {
  variants: {
    size: {
      default: "section",
      sm: "section-sm",
    },
    tone: {
      default: "",
      alt: "section-alt",
    },
  },
  defaultVariants: {
    size: "default",
    tone: "default",
  },
});

export function Section({
  className,
  size,
  tone,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof sectionVariants>) {
  return (
    <section
      className={cn(sectionVariants({ size, tone }), className)}
      {...props}
    ></section>
  );
}
