import { useParams, useNavigate } from "react-router-dom";
import { doshaData } from "@/data/doshaData";
import { ArrowLeft, Droplets, Flame, Wind, Heart, Apple, Ban, Leaf, Clock, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const iconMap: Record<string, React.ReactNode> = {
  vata: <Wind className="w-5 h-5" />,
  pitta: <Flame className="w-5 h-5" />,
  kapha: <Droplets className="w-5 h-5" />,
};

const DoshaDetail = () => {
  const { doshaType } = useParams<{ doshaType: string }>();
  const navigate = useNavigate();
  const dosha = doshaData[doshaType || "vata"];

  if (!dosha) {
    navigate("/dashboard");
    return null;
  }

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div
        className="relative py-12 px-4"
        style={{ background: `linear-gradient(135deg, ${dosha.color}22, ${dosha.color}11)` }}
      >
        <div className="max-w-5xl mx-auto">
          <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Button>

          <motion.div {...fadeUp} className="flex items-center gap-4 mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-primary-foreground"
              style={{ backgroundColor: dosha.color }}
            >
              {iconMap[doshaType || "vata"]}
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold text-foreground">
                {dosha.name} <span className="text-2xl opacity-60">{dosha.sanskrit}</span>
              </h1>
              <p className="text-muted-foreground font-medium">{dosha.element}</p>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="flex flex-wrap gap-2 mb-4">
            {dosha.qualities.map((q) => (
              <Badge key={q} variant="secondary" className="text-xs">
                {q}
              </Badge>
            ))}
          </motion.div>

          <motion.p {...fadeUp} transition={{ delay: 0.2 }} className="text-foreground/80 max-w-3xl leading-relaxed">
            {dosha.description}
          </motion.p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* Body & Personality */}
        <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-6">
          <InfoCard icon={<Heart className="w-5 h-5 text-primary" />} title="Body Type" content={dosha.bodyType} />
          <InfoCard icon={<Sun className="w-5 h-5 text-primary" />} title="Personality" content={dosha.personality} />
        </motion.div>

        {/* Imbalance Signs */}
        <motion.div {...fadeUp}>
          <SectionTitle icon="⚠️" title="Signs of Imbalance" />
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {dosha.imbalanceSigns.map((sign, i) => (
              <div key={i} className="bg-card rounded-xl p-3 text-sm text-foreground border border-border">
                {sign}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Foods */}
        <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-6">
          <div>
            <SectionTitle icon={<Apple className="w-5 h-5 text-primary" />} title="Balancing Foods" />
            <ul className="space-y-2">
              {dosha.balancingFoods.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-primary mt-0.5">✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle icon={<Ban className="w-5 h-5 text-destructive" />} title="Foods to Avoid" />
            <ul className="space-y-2">
              {dosha.avoidFoods.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-destructive mt-0.5">✗</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Herbs */}
        <motion.div {...fadeUp}>
          <SectionTitle icon={<Leaf className="w-5 h-5 text-primary" />} title="Recommended Herbs" />
          <div className="flex flex-wrap gap-3">
            {dosha.herbs.map((herb) => (
              <div
                key={herb}
                className="px-4 py-2 rounded-full border border-border bg-card text-sm font-medium text-foreground"
              >
                🌿 {herb}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Yoga Poses */}
        <motion.div {...fadeUp}>
          <SectionTitle icon="🧘" title="Recommended Yoga Poses" />
          <div className="grid md:grid-cols-3 gap-6">
            {dosha.yogaPoses.map((pose, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-card)]"
              >
                <div className="aspect-square overflow-hidden bg-accent/30">
                  <img
                    src={pose.image}
                    alt={pose.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-display font-bold text-foreground">{pose.name}</h4>
                  <p className="text-xs text-muted-foreground italic mb-2">{pose.sanskrit}</p>
                  <p className="text-xs text-primary font-medium mb-2">⏱ {pose.duration}</p>
                  <p className="text-sm text-muted-foreground mb-3">{pose.instructions}</p>
                  <div className="flex flex-wrap gap-1">
                    {pose.benefits.map((b, j) => (
                      <span key={j} className="text-[10px] bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pranayama */}
        <motion.div {...fadeUp}>
          <SectionTitle icon="🌬️" title="Pranayama (Breathing Exercises)" />
          <div className="grid sm:grid-cols-3 gap-4">
            {dosha.pranayama.map((p, i) => (
              <div key={i} className="bg-card rounded-xl p-4 border border-border text-center">
                <p className="text-sm font-medium text-foreground">{p}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Routine */}
        <motion.div {...fadeUp}>
          <SectionTitle icon={<Clock className="w-5 h-5 text-primary" />} title="Ideal Daily Routine (Dinacharya)" />
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="space-y-3">
              {dosha.dailyRoutine.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: dosha.color }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-sm text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Seasonal Note */}
        <motion.div {...fadeUp} className="bg-accent/50 rounded-2xl p-6 border border-border">
          <h3 className="font-display font-semibold text-foreground mb-2">🌍 Seasonal Guidance</h3>
          <p className="text-sm text-muted-foreground">{dosha.seasons}</p>
        </motion.div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) => (
  <div className="bg-card rounded-2xl p-5 border border-border">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <h3 className="font-display font-semibold text-foreground">{title}</h3>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
  </div>
);

const SectionTitle = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex items-center gap-2 mb-4">
    <span>{icon}</span>
    <h3 className="text-xl font-display font-bold text-foreground">{title}</h3>
  </div>
);

export default DoshaDetail;
