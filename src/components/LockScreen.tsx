import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Lock, Unlock } from "lucide-react";

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [answer, setAnswer] = useState<string>("");
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // On accepte "Celia" ou "Célia" (insensible à la casse et aux accents)
    const validNames = ["celia", "célia"];
    if (validNames.includes(answer.toLowerCase().trim())) {
      onUnlock();
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 pb-48 md:pb-45 lg:pb-38">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        className="max-w-md w-full z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="text-center mb-12"
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="inline-block"
          >
            <Lock className="w-16 h-16 text-amber-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]" />
          </motion.div>

          <h1 className="text-3xl md:text-4xl font-serif text-amber-400 mb-4 tracking-tight">
            Accès Réservé
          </h1>
          <p className="text-slate-400 italic text-lg px-4">
            "Quel est le prénom de la plus belle femme du Cameroun ?"
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-6 py-5 bg-slate-900/50 border-2 border-amber-400/30 rounded-2xl text-amber-400 text-center text-2xl font-serif placeholder-amber-400/20 focus:outline-none focus:border-amber-400 transition-all duration-300 backdrop-blur-sm"
              placeholder="Écris ton nom ici..."
              autoFocus
            />

            {/* Effet de lueur pulsante autour de l'input */}
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              animate={{
                boxShadow: [
                  "0 0 10px rgba(251, 191, 36, 0.1)",
                  "0 0 30px rgba(251, 191, 36, 0.3)",
                  "0 0 10px rgba(251, 191, 36, 0.1)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>

          <motion.button
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-amber-500 to-amber-300 text-slate-950 rounded-2xl text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-transform"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Unlock className="w-5 h-5" />
            Déverrouiller mon cœur
          </motion.button>

          <div className="flex justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400/40 animate-pulse" />
            <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">
              Honneur à la reine
            </span>
            <Sparkles className="w-4 h-4 text-amber-400/40 animate-pulse" />
          </div>
        </form>
      </motion.div>
    </div>
  );
};
