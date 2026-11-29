import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const headingVariants = cva("", {
  variants: {
    size: {
      "display-xl": "display-xl",
      display: "display",
      h2: "h2",
      h3: "h3",
    },
  },
  defaultVariants: {
    size: "h2",
  },
});

type HeadingProps = React.ComponentProps<"h2"> &
  VariantProps<typeof headingVariants> & {
    as?: "h1" | "h2" | "h3" | "h4";
  };

export function Heading({
  as: Tag = "h2",
  className,
  size,
  ...props
}: HeadingProps) {
  return (
    <Tag className={cn(headingVariants({ size }), className)} {...props}></Tag>
  );
}
