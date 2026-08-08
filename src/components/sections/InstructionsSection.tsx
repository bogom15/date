import { motion } from "framer-motion";
import { Calendar, Shirt, Sparkles, Heart, ArrowRight } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { RomanticCard } from "@/components/ui/RomanticCard";
import { dateContent } from "@/config/dateContent";

interface InstructionsSectionProps {
  onNext: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  calendar: <Calendar className="w-6 h-6" />,
  shirt: <Shirt className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
  heart: <Heart className="w-6 h-6" />,
};

export function InstructionsSection({ onNext }: InstructionsSectionProps) {
  const { instructions } = dateContent;

  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full text-center"
      >
        <h2 className="text-4xl font-serif font-semibold text-foreground mb-3">
          {instructions.title}
        </h2>
        <p className="text-muted-foreground mb-10">{instructions.subtitle}</p>

        <div className="space-y-4 mb-10">
          {instructions.cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <RomanticCard variant="elevated" padding="default" className="text-left">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-light flex items-center justify-center text-rose shrink-0">
                    {iconMap[card.icon]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">
                      {card.title}
                    </p>
                    <p className="text-lg font-semibold text-foreground mb-1">
                      {card.content}
                    </p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {card.description.map((line, lineIndex) => (
                        <p key={lineIndex}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </RomanticCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <RomanticButton variant="hero" size="lg" onClick={onNext}>
            One More Thing...
            <ArrowRight className="w-4 h-4" />
          </RomanticButton>
        </motion.div>
      </motion.div>
    </div>
  );
}
