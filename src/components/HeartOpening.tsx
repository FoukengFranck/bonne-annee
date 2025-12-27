/* eslint-disable react-hooks/purity */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Mail, Sparkles } from "lucide-react";

export const HeartOpening: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Génération unique des particules pour éviter le "re-render" saccadé
  const particles = useMemo(
    () =>
      [...Array(20)].map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: Math.random() * 10 + 7,
        delay: Math.random() * 5,
        size: Math.random() * 3 + 1,
      })),
    []
  );

  const message = `Celia, ma douce,

Regarder cette photo, c'est voir l'homme qui t'aime et qui compte chaque seconde qui nous sépare de nos retrouvailles.

Je sais que parfois, ton cœur a le réflexe de se fermer, de devenir froid ou distant par peur de souffrir ou par crainte de ne pas être à la hauteur. Je sais que tu as peur que l'on te blesse. Mais sache une chose : je ne vois pas seulement la reine que tu es, je vois aussi cette part de toi qui hésite et qui a besoin d'être rassurée.

Tu n'as plus besoin de te protéger de moi, ni de douter de ta beauté, car à mes yeux, tu es une évidence. Ne sois pas triste pour le passé ou pour tes doutes ; laisse-moi simplement te prouver, un jour après l'autre, que mon amour pour toi est sincère et patient.

2025 a été l'année où nos cœurs se sont trouvés entre Douala et Yaoundé. Je te promets que 2026 sera l'année où nos mains se toucheront enfin, et où toutes tes craintes s'envoleront dans mes bras.

Bonne année à toi, ma reine. Tu es ma plus belle destination, et je ne cesserai jamais d'essayer avec toi.`;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Particules Animées */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-amber-400/20 rounded-full"
            animate={{
              y: [1000, -100],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              bottom: "-5%",
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl w-full z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="button-gate"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="relative mb-8"
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Mail className="w-24 h-24 md:w-32 md:h-32 text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]" />
                <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-amber-200 animate-pulse" />
              </motion.div>

              <motion.button
                onClick={() => setIsOpen(true)}
                className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-300 text-slate-900 rounded-full flex items-center gap-3 shadow-xl hover:shadow-amber-500/20 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart className="w-5 h-5 fill-slate-900 group-hover:scale-125 transition-transform" />
                <span className="text-lg font-bold">
                  Lire ma lettre pour toi
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="content-letter"
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, type: "spring" }}
            >
              {/* Photo Section */}
              <motion.div
                className="relative mx-auto lg:mx-0 max-w-[320px] lg:max-w-full"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-3xl blur-lg opacity-30 animate-pulse" />
                <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-[3/4] shadow-2xl">
                  <img
                    src="/FKBF.jpeg"
                    alt="L'homme qui t'aime"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                </div>

                {/* Petit badge flottant sur la photo */}
                <motion.div
                  className="absolute -bottom-4 -right-4 bg-slate-900 border border-amber-400/50 p-3 rounded-xl shadow-lg"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <p className="text-amber-400 font-serif text-sm italic">
                    Pour ma Reine...
                  </p>
                </motion.div>
              </motion.div>

              {/* Message Section */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl backdrop-blur-md shadow-2xl">
                  <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                    <p className="text-slate-200 text-base md:text-lg font-serif leading-relaxed italic whitespace-pre-line">
                      {message}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-end">
                    <div>
                      <p className="text-amber-400 font-bold text-lg">
                        À jamais,
                      </p>
                      <p className="text-slate-500 text-sm">
                        Ton futur en 2026
                      </p>
                    </div>
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        filter: [
                          "drop-shadow(0 0 0px #f43f5e)",
                          "drop-shadow(0 0 10px #f43f5e)",
                          "drop-shadow(0 0 0px #f43f5e)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(251, 191, 36, 0.3); border-radius: 10px; }
      `}</style>
    </div>
  );
};
