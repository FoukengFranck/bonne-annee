import React from "react";
import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";

export const FuturePhoto: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <motion.div
        className="max-w-2xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Le Cadre Polaroid Magique */}
        <motion.div
          className="relative aspect-[4/5] md:aspect-[4/3] rounded-3xl border-2 border-amber-400/30 overflow-hidden bg-slate-900/40 backdrop-blur-xl"
          animate={{
            boxShadow: [
              "0 0 40px rgba(251, 191, 36, 0.1)",
              "0 0 70px rgba(251, 191, 36, 0.3)",
              "0 0 40px rgba(251, 191, 36, 0.1)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Effet de balayage (Scanner) */}
          <motion.div
            className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent z-10"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />

          {/* Arrière-plan décoratif */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-rose-500 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-amber-500 rounded-full blur-[100px]" />
          </div>

          {/* Contenu Central */}
          <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="relative"
            >
              <Camera className="w-20 h-20 text-amber-400 mb-6 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]" />
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="text-amber-200 w-8 h-8" />
              </motion.div>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-4xl font-serif text-amber-400 mb-6 tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Emplacement réservé
            </motion.h2>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <p className="text-slate-300 text-lg font-light italic">
                "Notre première photo ensemble..."
              </p>

              <div className="flex flex-col items-center">
                <span className="text-slate-500 text-sm uppercase tracking-[0.2em] mb-2">
                  Chargement prévu
                </span>
                <motion.span
                  className="text-amber-400 text-4xl font-bold font-serif tracking-widest"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  2026
                </motion.span>
              </div>
            </motion.div>

            {/* Barre de progression stylisée */}
            <div className="w-full max-w-xs mt-12">
              <div className="flex justify-between text-xs text-amber-400/60 mb-2 uppercase tracking-tighter">
                <span>Espoir</span>
                <span>Réalité</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-rose-400 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 3, delay: 2, ease: "circOut" }}
                />
              </div>
              <motion.p
                className="text-[10px] text-slate-500 mt-2 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
              >
                * Connexion de l'âme en cours... 75%
              </motion.p>
            </div>
          </div>

          {/* Coins esthétiques (Style Viseur de Caméra) */}
          <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-amber-400/40 rounded-tl-lg" />
          <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-amber-400/40 rounded-tr-lg" />
          <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-amber-400/40 rounded-bl-lg" />
          <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-amber-400/40 rounded-br-lg" />
        </motion.div>

        {/* Message de conclusion sous le cadre */}
        <motion.p
          className="text-slate-400 text-center mt-10 text-lg font-light italic px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          "Parce que la plus belle des photos sera celle où je n'aurai plus
          besoin d'écran pour te voir."
        </motion.p>
      </motion.div>
    </div>
  );
};
