import { motion } from "framer-motion";
import { dateContent } from "@/config/dateContent";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: number;
  unlocked: boolean;
}

export function ProgressIndicator({ currentStep, unlocked }: ProgressIndicatorProps) {
  const steps = dateContent.steps;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-card/90 backdrop-blur-md rounded-full px-4 py-2 shadow-romantic border border-border/30">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id || (step.id === 5 && unlocked);
          
          return (
            <div key={step.id} className="flex items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.2 : 1,
                  backgroundColor: isCompleted 
                    ? "hsl(var(--rose))" 
                    : isActive 
                      ? "hsl(var(--coral))" 
                      : "hsl(var(--muted))",
                }}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-colors",
                )}
              />
              {index < steps.length - 1 && (
                <div 
                  className={cn(
                    "w-6 h-0.5 mx-1 transition-colors",
                    isCompleted ? "bg-rose" : "bg-muted"
                  )} 
                />
              )}
            </div>
          );
        })}
      </div>
      <p className="text-center text-xs text-muted-foreground mt-2 font-medium">
        {steps[currentStep - 1]?.name || "Start"}
      </p>
    </div>
  );
}
