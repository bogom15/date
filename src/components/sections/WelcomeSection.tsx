import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { RomanticCard } from "@/components/ui/RomanticCard";
import { dateContent } from "@/config/dateContent";

interface WelcomeSectionProps {
  onNext: () => void;
}

export function WelcomeSection({ onNext }: WelcomeSectionProps) {
  const { welcome } = dateContent;

  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full"
      >
        <RomanticCard variant="glass" padding="xl" className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl font-serif font-semibold text-foreground mb-8"
          >
            {welcome.greeting}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg text-foreground/90 leading-relaxed mb-8 space-y-4"
          >
            {welcome.message.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl font-serif italic text-rose-dark mb-10"
          >
            {welcome.signature}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <RomanticButton variant="default" size="lg" onClick={onNext}>
              Continue
              <ArrowRight className="w-4 h-4" />
            </RomanticButton>
          </motion.div>
        </RomanticCard>
      </motion.div>
    </div>
  );
}
