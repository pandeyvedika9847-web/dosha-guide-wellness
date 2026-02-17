import { motion } from "framer-motion";

interface DoshaInfoCardProps {
  dominant: string;
  vata: number;
  pitta: number;
  kapha: number;
}

const doshaDetails: Record<string, { emoji: string; element: string; meaning: string; tip: string }> = {
  vata: {
    emoji: "🌬️",
    element: "Air + Ether",
    meaning: "Your dominant energy governs movement, creativity, and the nervous system. You are naturally quick-thinking and adaptable.",
    tip: "Focus on warmth, routine, and grounding practices to stay balanced.",
  },
  pitta: {
    emoji: "🔥",
    element: "Fire + Water",
    meaning: "Your dominant energy governs digestion, metabolism, and transformation. You are naturally ambitious and focused.",
    tip: "Embrace cooling foods, avoid excess heat, and practice patience.",
  },
  kapha: {
    emoji: "💧",
    element: "Earth + Water",
    meaning: "Your dominant energy governs structure, stability, and immunity. You are naturally calm and nurturing.",
    tip: "Stay active, embrace variety, and favor light, warm foods.",
  },
};

const DominantDoshaCard = ({ dominant, vata, pitta, kapha }: DoshaInfoCardProps) => {
  const info = doshaDetails[dominant];
  const total = vata + pitta + kapha;
  const dominantPercent = Math.round(((dominant === "vata" ? vata : dominant === "pitta" ? pitta : kapha) / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-5 shadow-[var(--shadow-card)] border border-border"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{info.emoji}</span>
        <div>
          <h3 className="font-display font-bold text-lg text-foreground capitalize">
            {dominant} Dominant ({dominantPercent}%)
          </h3>
          <p className="text-xs text-muted-foreground">{info.element}</p>
        </div>
      </div>
      <p className="text-sm text-foreground/80 leading-relaxed mb-3">{info.meaning}</p>
      <div className="bg-accent/50 rounded-xl p-3">
        <p className="text-xs font-semibold text-primary mb-1">💡 Key Tip</p>
        <p className="text-sm text-muted-foreground">{info.tip}</p>
      </div>
    </motion.div>
  );
};

export default DominantDoshaCard;
