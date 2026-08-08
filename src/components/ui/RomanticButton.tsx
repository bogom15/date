import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const romanticButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-romantic hover:shadow-card-romantic hover:scale-[1.02] active:scale-[0.98]",
        hero:
          "bg-gradient-to-r from-rose to-coral text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] font-semibold tracking-wide",
        outline:
          "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        ghost:
          "text-foreground hover:bg-rose-light hover:text-rose-dark",
        soft:
          "bg-rose-light text-rose-dark hover:bg-rose/20",
        gold:
          "bg-gradient-to-r from-gold to-gold-light text-burgundy font-semibold shadow-romantic hover:shadow-card-romantic",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-base",
        xl: "h-16 px-12 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface RomanticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof romanticButtonVariants> {
  asChild?: boolean;
}

const RomanticButton = React.forwardRef<HTMLButtonElement, RomanticButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(romanticButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
RomanticButton.displayName = "RomanticButton";

export { RomanticButton, romanticButtonVariants };
