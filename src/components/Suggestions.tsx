import { Apple, Ban, Dumbbell } from "lucide-react";

interface Props {
  dominant: string;
}

const suggestions: Record<string, { eat: string[]; avoid: string[]; exercise: string[] }> = {
  vata: {
    eat: ["Warm soups & stews", "Cooked grains (rice, oats)", "Sweet fruits (bananas, mangoes)", "Ghee & warm milk", "Root vegetables"],
    avoid: ["Raw salads", "Cold beverages", "Dried fruits", "Caffeine", "Beans & lentils (excess)"],
    exercise: ["Gentle yoga (Hatha)", "Walking in nature", "Tai Chi", "Swimming in warm water", "Pranayama breathing"],
  },
  pitta: {
    eat: ["Cooling foods (cucumber, melon)", "Sweet & bitter vegetables", "Coconut water", "Basmati rice", "Fresh dairy (milk, ghee)"],
    avoid: ["Spicy foods", "Fermented foods", "Sour fruits", "Red meat", "Alcohol & coffee"],
    exercise: ["Swimming", "Moonlight walks", "Yoga (Sheetali pranayama)", "Moderate cycling", "Garden walks"],
  },
  kapha: {
    eat: ["Light & warm foods", "Spicy foods (ginger, turmeric)", "Honey (in moderation)", "Leafy greens", "Beans & legumes"],
    avoid: ["Heavy & oily foods", "Dairy (excess)", "Sweet foods", "Cold drinks", "Wheat & rice (excess)"],
    exercise: ["Vigorous yoga (Ashtanga)", "Running or jogging", "HIIT workouts", "Dance", "Surya Namaskar"],
  },
};

const Suggestions = ({ dominant }: Props) => {
  const data = suggestions[dominant] || suggestions.vata;

  return (
    <div className="bg-card rounded-2xl p-5 shadow-[var(--shadow-card)] h-full">
      <h3 className="font-display font-semibold text-foreground mb-1">
        Personalized Recommendations
      </h3>
      <p className="text-xs text-muted-foreground mb-5">
        Based on your elevated <span className="capitalize font-semibold text-primary">{dominant}</span> dosha
      </p>

      <div className="space-y-5">
        <Section icon={<Apple className="w-4 h-4 text-primary" />} title="Foods to Eat" items={data.eat} />
        <Section icon={<Ban className="w-4 h-4 text-destructive" />} title="Foods to Avoid" items={data.avoid} />
        <Section icon={<Dumbbell className="w-4 h-4 text-primary" />} title="Recommended Exercises" items={data.exercise} />
      </div>
    </div>
  );
};

const Section = ({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) => (
  <div>
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
    </div>
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-primary">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default Suggestions;
