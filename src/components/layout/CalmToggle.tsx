"use client";
import { Flame, Leaf } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { useCalmMode } from "./useCalmMode";

export function CalmToggle() {
  const { calm, toggle } = useCalmMode();
  return (
    <IconButton
      onClick={toggle}
      label={calm ? "Rustige modus uitzetten" : "Rustige modus aanzetten"}
    >
      {calm ? (
        <Flame strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Leaf strokeWidth={1.8} aria-hidden="true" />
      )}
    </IconButton>
  );
}
