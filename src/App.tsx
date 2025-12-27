import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LockScreen } from "./components/LockScreen";
import { CurtainReveal } from "./components/CurtainReveal"; // Assure-toi que ce fichier existe
import { CameroonMap } from "./components/CameroonMap";
import { FuturePhoto } from "./components/FuturePhoto";
import { HeartOpening } from "./components/HeartOpening";
import { ChevronRight } from "lucide-react";

// Définition des étapes pour TypeScript
type Stage = "lock" | "curtain" | "map" | "future" | "heart";

const App: React.FC = () => {
  const [stage, setStage] = useState<Stage>("lock");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleUnlock = () => {
    setStage("curtain");
    // Lancement de la musique après l'interaction (requis par les navigateurs)
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
      audioRef.current.play().catch((error) => {
        console.log("Audio playback failed:", error);
      });
    }
  };

  const handleCurtainComplete = () => {
    setStage("map");
  };

  const nextStage = () => {
    if (stage === "map") setStage("future");
    else if (stage === "future") setStage("heart");
  };

  return (
    <div className="relative bg-slate-950 min-h-screen overflow-x-hidden">
      {/* Musique de fond : Choisis une musique douce/romantique si possible */}
      <audio ref={audioRef} src="/those-eyes.mp3" loop preload="auto" />

      <AnimatePresence mode="wait">
        {stage === "lock" && (
          <motion.div
            key="lock"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <LockScreen onUnlock={handleUnlock} />
          </motion.div>
        )}

        {stage === "curtain" && (
          <div key="curtain">
            <CurtainReveal onComplete={handleCurtainComplete} />
          </div>
        )}

        {stage === "map" && (
          <motion.div
            key="map"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <CameroonMap />
            <NavigationButton onClick={nextStage} />
          </motion.div>
        )}

        {stage === "future" && (
          <motion.div
            key="future"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <FuturePhoto />
            <NavigationButton onClick={nextStage} />
          </motion.div>
        )}

        {stage === "heart" && (
          <motion.div
            key="heart"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HeartOpening />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Bouton de navigation stylisé
 */
interface NavButtonProps {
  onClick: () => void;
}

const NavigationButton: React.FC<NavButtonProps> = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-4 sm:bottom-6 md:bottom-10 right-4 sm:right-6 md:right-10 
                 p-3 sm:p-4 md:p-5 
                 bg-gradient-to-r from-amber-500 to-amber-300 
                 rounded-full shadow-[0_0_20px_rgba(251,191,36,0.4)] z-50 
                 flex items-center justify-center group"
      whileHover={{ scale: 1.1, boxShadow: "0_0_30px_rgba(251,191,36,0.6)" }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 4, type: "spring" }}
    >
      <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-slate-950 group-hover:translate-x-1 transition-transform" />
    </motion.button>
  );
};
export default App;
