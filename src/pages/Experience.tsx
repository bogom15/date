import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useDateProgress } from "@/hooks/useDateProgress";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { WelcomeSection } from "@/components/sections/WelcomeSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { InstructionsSection } from "@/components/sections/InstructionsSection";
import { GameSection } from "@/components/sections/GameSection";
import { RevealSection } from "@/components/sections/RevealSection";

export default function Experience() {
  const navigate = useNavigate();
  const {
    progress,
    isLoaded,
    goToStep,
    nextStep,
    unlock,
    reset,
  } = useDateProgress();

  // Redirect to landing if experience hasn't started
  useEffect(() => {
    if (isLoaded && progress.progressStep === 0) {
      navigate("/");
    }
  }, [isLoaded, progress.progressStep, navigate]);

  const handleRestart = () => {
    reset();
    navigate("/");
  };

  const handleGameComplete = () => {
    unlock();
    goToStep(5);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen hero-gradient flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-rose text-lg"
        >
          Loading...
        </motion.div>
      </div>
    );
  }

  const renderSection = () => {
    switch (progress.progressStep) {
      case 1:
        return <WelcomeSection onNext={nextStep} />;
      case 2:
        return <GallerySection onNext={nextStep} />;
      case 3:
        return <InstructionsSection onNext={nextStep} />;
      case 4:
        return (
          <GameSection
            onComplete={handleGameComplete}
            unlocked={progress.unlocked}
          />
        );
      case 5:
        if (!progress.unlocked) {
          goToStep(4);
          return null;
        }
        return <RevealSection onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {progress.progressStep > 0 && (
        <ProgressIndicator
          currentStep={progress.progressStep}
          unlocked={progress.unlocked}
        />
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={progress.progressStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
