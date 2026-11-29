import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-[3.111rem] w-full min-w-0 rounded-control border-2 border-input bg-card px-4 py-2.5 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground aria-invalid:border-3 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
