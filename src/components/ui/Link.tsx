import NextLink from "next/link";
import { cn } from "@/lib/utils";

type LinkProps = React.ComponentProps<typeof NextLink>;

export function Link({ className, ...props }: LinkProps) {
  return <NextLink className={cn(className)} {...props} />;
}
