import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface CurtainRevealProps {
  onComplete: () => void;
}

export function CurtainReveal({ onComplete }: CurtainRevealProps) {
  const [stars, setStars] = useState<
    Array<{ id: number; x: number; delay: number }>
  >([]);

  useEffect(() => {
    // Generate random stars
    const newStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStars(newStars);

    // Complete the curtain reveal after animation
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Left curtain */}
      <motion.div
        className="absolute top-0 left-0 w-1/2 h-full bg-slate-950"
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Right curtain */}
      <motion.div
        className="absolute top-0 right-0 w-1/2 h-full bg-slate-950"
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Golden stars falling */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-2 h-2 bg-amber-400 rounded-full"
          initial={{
            top: -20,
            left: `${star.x}%`,
            opacity: 0,
            scale: 0,
          }}
          animate={{
            top: "100vh",
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: star.delay,
            ease: "linear",
          }}
          style={{
            boxShadow: "0 0 10px rgba(251, 191, 36, 0.8)",
          }}
        />
      ))}
    </div>
  );
}
