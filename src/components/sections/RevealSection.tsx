import { motion } from "framer-motion";
import { MapPin, Heart, Sparkles, RotateCcw } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { RomanticCard } from "@/components/ui/RomanticCard";
import { dateContent } from "@/config/dateContent";
import { downloadSaveTheDate } from "@/lib/calendar";

interface RevealSectionProps {
  onRestart: () => void;
}

export function RevealSection({ onRestart }: RevealSectionProps) {
  const { reveal, instructions } = dateContent;

  const handleSaveTheDate = () => {
    downloadSaveTheDate({
      dateLabel: instructions.cards[0].content,
      title: `Date with you 💕 — ${reveal.location.name}`,
      location: reveal.location.address,
      description: `${reveal.location.hint}. ${reveal.secretMessage}`,
    });
  };

  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full"
      >
        {/* Celebration */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center gap-4 mb-8"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          >
            <Sparkles className="w-8 h-8 text-gold" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          >
            <Heart className="w-10 h-10 text-rose fill-rose" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          >
            <Sparkles className="w-8 h-8 text-gold" />
          </motion.div>
        </motion.div>

        <h2 className="text-4xl font-serif font-semibold text-foreground text-center mb-8">
          {reveal.title}
        </h2>

        {/* Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <RomanticCard variant="elevated" padding="lg" className="mb-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose to-coral flex items-center justify-center text-primary-foreground shrink-0">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-1">
                  {reveal.location.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-2">
                  {reveal.location.address}
                </p>
                <p className="text-foreground/80 italic text-sm">
                  {reveal.location.hint}
                </p>
              </div>
            </div>
          </RomanticCard>
        </motion.div>

        {/* Secret Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <RomanticCard variant="soft" padding="lg" className="mb-8 text-center">
            <p className="text-lg text-foreground leading-relaxed">
              "{reveal.secretMessage}"
            </p>
          </RomanticCard>
        </motion.div>

        {/* Ending */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center"
        >
          <p className="text-2xl font-serif italic text-rose-dark mb-8">
            {reveal.endingNote}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <RomanticButton variant="hero" size="lg" onClick={handleSaveTheDate}>
              <Heart className="w-4 h-4" />
              {reveal.ctaText}
            </RomanticButton>
            
            <RomanticButton variant="outline" size="lg" onClick={onRestart}>
              <RotateCcw className="w-4 h-4" />
              Restart Experience
            </RomanticButton>
          </div>
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="w-24 h-0.5 bg-gradient-to-r from-coral to-rose mx-auto mt-12"
        />
      </motion.div>
    </div>
  );
}
