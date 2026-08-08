import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, RotateCcw, ArrowRight } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { RomanticCard } from "@/components/ui/RomanticCard";
import { dateContent } from "@/config/dateContent";

interface GameSectionProps {
  onComplete: () => void;
  unlocked: boolean;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

export function GameSection({ onComplete, unlocked }: GameSectionProps) {
  const { game } = dateContent;
  const [gameState, setGameState] = useState<"idle" | "playing" | "won" | "lost">(
    unlocked ? "won" : "idle"
  );
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(game.timeLimit);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [nextHeartId, setNextHeartId] = useState(0);

  // Start the game
  const startGame = useCallback(() => {
    setGameState("playing");
    setScore(0);
    setTimeLeft(game.timeLimit);
    setHearts([]);
    setNextHeartId(0);
  }, [game.timeLimit]);

  // Timer countdown
  useEffect(() => {
    if (gameState !== "playing") return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState(score >= game.targetScore ? "won" : "lost");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, score, game.targetScore]);

  // Check win condition
  useEffect(() => {
    if (gameState === "playing" && score >= game.targetScore) {
      setGameState("won");
      onComplete();
    }
  }, [score, game.targetScore, gameState, onComplete]);

  // Spawn hearts
  useEffect(() => {
    if (gameState !== "playing") return;

    const spawnHeart = () => {
      const x = Math.random() * 80 + 10; // 10% - 90%
      const y = Math.random() * 60 + 20; // 20% - 80%
      
      setHearts((prev) => [...prev, { id: nextHeartId, x, y }]);
      setNextHeartId((prev) => prev + 1);

      // Remove heart after 1.5 seconds if not tapped
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== nextHeartId));
      }, 1500);
    };

    const interval = setInterval(spawnHeart, 600);
    return () => clearInterval(interval);
  }, [gameState, nextHeartId]);

  // Handle heart tap
  const handleHeartTap = (heartId: number) => {
    setHearts((prev) => prev.filter((h) => h.id !== heartId));
    setScore((prev) => prev + 1);
  };

  if (gameState === "won" || unlocked) {
    return (
      <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: 3 }}
            className="text-6xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-4">
            {game.winMessage}
          </h2>
          <p className="text-muted-foreground mb-8">
            The secret has been unlocked...
          </p>
          <RomanticButton variant="hero" size="lg" onClick={onComplete}>
            See the Reveal
            <ArrowRight className="w-4 h-4" />
          </RomanticButton>
        </motion.div>
      </div>
    );
  }

  if (gameState === "lost") {
    return (
      <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="text-6xl mb-6">💝</div>
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-4">
            {game.loseMessage}
          </h2>
          <p className="text-muted-foreground mb-8">
            You got {score} out of {game.targetScore} hearts
          </p>
          <RomanticButton variant="default" size="lg" onClick={startGame}>
            <RotateCcw className="w-4 h-4" />
            Try Again
          </RomanticButton>
        </motion.div>
      </div>
    );
  }

  if (gameState === "idle") {
    return (
      <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full text-center"
        >
          <RomanticCard variant="glass" padding="xl">
            <Heart className="w-16 h-16 text-rose mx-auto mb-6 animate-heart-beat" />
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-3">
              {game.title}
            </h2>
            <p className="text-muted-foreground mb-6">{game.subtitle}</p>
            
            <div className="bg-rose-light/50 rounded-xl p-4 mb-8">
              <p className="text-foreground font-medium">{game.instruction}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Collect {game.targetScore} hearts in {game.timeLimit} seconds
              </p>
            </div>

            <RomanticButton variant="hero" size="lg" onClick={startGame}>
              <Heart className="w-4 h-4" />
              Start Challenge
            </RomanticButton>
          </RomanticCard>
        </motion.div>
      </div>
    );
  }

  // Playing state
  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Score and Timer */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 flex gap-6">
        <div className="bg-card/90 backdrop-blur-md rounded-full px-5 py-2 shadow-romantic">
          <span className="text-rose font-bold text-lg">{score}</span>
          <span className="text-muted-foreground text-sm"> / {game.targetScore}</span>
        </div>
        <div className="bg-card/90 backdrop-blur-md rounded-full px-5 py-2 shadow-romantic">
          <span className={`font-bold text-lg ${timeLeft <= 5 ? "text-destructive" : "text-foreground"}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* Game Area */}
      <div className="w-full h-[60vh] relative">
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.button
              key={heart.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileTap={{ scale: 1.5 }}
              className="absolute"
              style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
              onClick={() => handleHeartTap(heart.id)}
            >
              <Heart className="w-12 h-12 text-rose fill-rose drop-shadow-lg hover:scale-110 transition-transform" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <p className="text-muted-foreground animate-pulse">Tap the hearts!</p>
    </div>
  );
}
