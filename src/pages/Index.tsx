import { useNavigate } from "react-router-dom";
import { useDateProgress } from "@/hooks/useDateProgress";
import { LandingSection } from "@/components/sections/LandingSection";
import { useEffect } from "react";

export default function Index() {
  const navigate = useNavigate();
  const { progress, isLoaded, startExperience } = useDateProgress();

  // Resume experience if already started
  useEffect(() => {
    if (isLoaded && progress.progressStep > 0) {
      navigate("/experience");
    }
  }, [isLoaded, progress.progressStep, navigate]);

  const handleStart = () => {
    startExperience();
    // Navigation will happen automatically via useEffect when progressStep updates
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen hero-gradient flex items-center justify-center">
        <div className="text-rose animate-pulse">Loading...</div>
      </div>
    );
  }

  return <LandingSection onStart={handleStart} />;
}
