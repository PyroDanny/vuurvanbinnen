import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const containerVariants = cva("", {
  variants: {
    size: {
      page: "container-page",
      narrow: "container-narrow",
    },
  },
  defaultVariants: {
    size: "page",
  },
});

type ContainerProps = React.ComponentProps<"div"> &
  VariantProps<typeof containerVariants>;

export function Container({ size, className, ...props }: ContainerProps) {
  return (
    <div className={cn(containerVariants({ size }), className)} {...props} />
  );
}
