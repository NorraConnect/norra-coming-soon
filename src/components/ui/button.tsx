import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "radix-ui";

// Norra buttons (V2): 56 px high, 8 px corners, 700 weight, an ink focus ring
// 3 px away. BUSINESS RULE: green (default) only for the one main action per
// screen; violet (secondary) for the other. Long labels wrap; on phones the caller makes
// buttons full width. The `btn` class lets dark surfaces keep button text
// colours while their plain links turn white.
const baseButtonVariants = cva(
  "btn group/button inline-flex max-w-full min-w-0 items-center justify-center gap-2.5 rounded-control border-2 border-transparent text-center text-base leading-snug font-bold whitespace-normal transition-colors outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground aria-disabled:cursor-not-allowed aria-disabled:border-disabled-border aria-disabled:bg-disabled aria-disabled:text-disabled-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        // Deep indigo: the main button on the soft grounds and lilac boxes.
        ink: "bg-ink text-white hover:bg-ink-hover",
        outline: "border-current bg-transparent hover:bg-band",
        ghost: "text-foreground hover:bg-muted",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        // Raspberry outline: removing something of your own (photo, account), never the main action.
        "destructive-outline":
          "border-destructive bg-card text-destructive hover:bg-destructive-bg",
        link: "min-h-12 px-0 text-foreground underline underline-offset-4 hover:decoration-2",
      },
      size: {
        default: "min-h-14 px-6 py-2.5",
        sm: "min-h-[2.667rem] px-4 py-1.5",
        lg: "min-h-[3.111rem] px-6 py-2.5",
        icon: "size-[2.667rem]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * The button classes, merged: a variant's border colour must replace the base
 * `border-transparent` (otherwise the stylesheet order decides and outline
 * links lose their border). Use it for links that look like a button.
 */
function buttonVariants(props?: Parameters<typeof baseButtonVariants>[0]): string {
  return cn(baseButtonVariants(props));
}

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof baseButtonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
