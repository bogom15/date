import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const romanticCardVariants = cva(
  "rounded-2xl transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "bg-card text-card-foreground shadow-card-romantic border border-border/50",
        elevated:
          "bg-card text-card-foreground shadow-lg hover:shadow-xl border border-border/30",
        glass:
          "bg-card/80 backdrop-blur-md text-card-foreground border border-border/20 shadow-romantic",
        soft:
          "bg-rose-light/50 text-card-foreground border border-rose/20",
        outline:
          "bg-transparent border-2 border-primary/30 text-card-foreground",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        default: "p-6",
        lg: "p-8",
        xl: "p-10",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
    },
  }
);

export interface RomanticCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof romanticCardVariants> {}

const RomanticCard = React.forwardRef<HTMLDivElement, RomanticCardProps>(
  ({ className, variant, padding, ...props }, ref) => {
    return (
      <div
        className={cn(romanticCardVariants({ variant, padding, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
RomanticCard.displayName = "RomanticCard";

export { RomanticCard, romanticCardVariants };
