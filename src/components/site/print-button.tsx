"use client";

import { Button } from "@/components/ui/button";

/**
 * Opens the browser's print dialog; hidden on paper itself. `secondary` (night
 * blue) where printing is not the main action of the screen (S19 overview).
 */
export function PrintButton({
  label,
  variant = "default",
  className,
}: {
  label: string;
  variant?: "default" | "secondary";
  className?: string;
}) {
  return (
    <Button
      type="button"
      size="lg"
      variant={variant}
      className={className ?? "self-start print:hidden"}
      onClick={() => {
        window.print();
      }}
    >
      {label}
    </Button>
  );
}
