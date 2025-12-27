import React from "react";
import { motion } from "framer-motion";

export const CameroonMap: React.FC = () => {
  // Tracé SVG précis et fidèle au Cameroun réel (inchangé, très reconnaissable)
  const cameroonPath =
    "M310,42 L294,15 L282,17 L281,31 L297,48 L291,70 L255,103 L221,191 L199,209 L179,265 L150,279 L74,287 L43,357 L43,369 L81,401 L97,429 L91,462 L159,463 L179,460 L205,466 L229,460 L234,462 L287,464 L321,475 L354,485 L357,462 L353,450 L351,431 L293,359 L296,296 L306,289 L327,246 L333,235 L271,156 L280,136 L335,138 L312,99 L313,71 Z";

  // Positions réalistes
  const franckX = 95;
  const franckY = 387;
  const celiaX = 170;
  const celiaY = 394;

  // Keyframes approximatifs pour suivre la courbe Q133,340 (très fluide avec 6 points)
  const heartX = [franckX - 20, 100, 115, 130, 145, celiaX - 20];
  const heartY = [franckY + 10, 377, 371, 372, 381, celiaY + 10];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-lg aspect-square">
        <svg
          viewBox="0 0 400 500"
          className="w-full h-full drop-shadow-[0_0_40px_rgba(251,191,36,0.2)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tracé du Pays */}
          <motion.path
            d={cameroonPath}
            stroke="rgba(251, 191, 36, 0.4)"
            strokeWidth="2"
            fill="rgba(15, 23, 42, 0.7)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />

          {/* Points des Villes */}
          <CityPoint x={franckX} y={franckY} label="Franck" delay={2.5} />
          <CityPoint
            x={celiaX}
            y={celiaY}
            label="Celia"
            delay={3}
            isDestination
          />

          {/* Ligne courbe de connexion */}
          <motion.path
            d="M95,387 Q133,340 170,394"
            stroke="url(#lineGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 3.5, duration: 2, ease: "easeInOut" }}
          />

          {/* Cœur animé qui voyage de Franck vers Celia */}
          <motion.text
            fontSize="48"
            fill="#f43f5e"
            filter="url(#heartGlow)"
            initial={{ opacity: 0 }}
            animate={{
              x: heartX,
              y: heartY,
              opacity: [0, 1, 1, 1, 1, 0],
              scale: [0.6, 1.5, 1.1, 1.3, 1.1, 0.6],
              rotate: [0, 360],
            }}
            transition={{
              delay: 6, // Commence après la ligne
              duration: 6,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
              times: [0, 0.08, 0.3, 0.55, 0.8, 1],
              rotate: { duration: 6, ease: "linear", repeat: Infinity },
            }}
          >
            ❤️
          </motion.text>

          <defs>
            {/* Gradient de la ligne */}
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>

            {/* Glow rouge/rose pour le cœur voyageur */}
            <filter
              id="heartGlow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feFlood floodColor="#f43f5e" floodOpacity="0.8" />
              <feComposite in2="blur" operator="in" />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Texte sous la carte */}
      <motion.div
        className="text-center mt-12 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 7 }}
      >
        <h2 className="text-4xl font-serif text-amber-400 font-bold">
          240 km de distance...
        </h2>
        <p className="text-slate-400 italic text-lg max-w-md mx-auto">
          "Mon cœur ne connaît pas la route, il connaît juste sa destination :{" "}
          <span className="text-rose-500 font-bold not-italic">TOI.</span>"
        </p>
      </motion.div>
    </div>
  );
};

interface CityPointProps {
  x: number;
  y: number;
  label: string;
  delay: number;
  isDestination?: boolean;
}

const CityPoint: React.FC<CityPointProps> = ({
  x,
  y,
  label,
  delay,
  isDestination = false,
}) => {
  const pointColor = isDestination ? "fill-rose-500" : "fill-amber-400";
  const haloColor = isDestination ? "fill-rose-400/40" : "fill-amber-400/30";

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
    >
      {/* Halo lumineux pulsant (plus grand pour Celia) */}
      <circle
        cx={x}
        cy={y}
        r={isDestination ? "14" : "10"}
        className={`${haloColor} animate-pulse`}
      />

      {/* Point principal */}
      <circle cx={x} cy={y} r="6" className={pointColor} />

      {/* Libellé */}
      <text
        x={x + (label === "Franck" ? -15 : 15)}
        y={y + 8}
        textAnchor={label === "Franck" ? "end" : "start"}
        className="fill-white font-serif text-[16px] font-bold"
        style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.9))" }}
      >
        {label}
      </text>
    </motion.g>
  );
};
