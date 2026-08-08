import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { dateContent } from "@/config/dateContent";

interface LandingSectionProps {
  onStart: () => void;
}

export function LandingSection({ onStart }: LandingSectionProps) {
  const { landing } = dateContent;

  return (
    <div className="min-h-screen hero-gradient flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-10 text-rose/30"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="w-8 h-8 fill-current" />
      </motion.div>
      <motion.div
        className="absolute top-40 right-12 text-coral/40"
        animate={{ y: [0, 10, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-16 text-gold/30"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Heart className="w-5 h-5 fill-current" />
      </motion.div>
      <motion.div
        className="absolute bottom-48 right-20 text-rose/20"
        animate={{ y: [0, 12, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Heart className="w-10 h-10 fill-current" />
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-md"
      >
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-16 h-0.5 bg-gradient-to-r from-rose to-coral mx-auto mb-8"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl md:text-6xl font-serif font-semibold text-foreground mb-3"
        >
          {landing.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-2xl md:text-3xl font-serif italic text-rose-dark mb-6"
        >
          {landing.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-muted-foreground text-lg mb-12"
        >
          {landing.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <RomanticButton
            variant="hero"
            size="xl"
            onClick={onStart}
            className="group"
          >
            <Heart className="w-5 h-5 group-hover:animate-heart-beat" />
            {landing.ctaText}
          </RomanticButton>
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
