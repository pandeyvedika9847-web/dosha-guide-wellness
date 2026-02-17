import { useNavigate } from "react-router-dom";
import { ArrowLeft, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-display font-bold text-foreground">About Ayurveda</h1>
          </div>

          <div className="prose prose-sm max-w-none space-y-6">
            <Section title="What is Ayurveda?">
              Ayurveda is a 5,000-year-old system of natural healing originating in India. The word "Ayurveda" comes from Sanskrit — "Ayur" (life) and "Veda" (knowledge) — meaning "the science of life." It is one of the oldest holistic healing systems, treating the mind, body, and spirit as one interconnected whole.
            </Section>

            <Section title="The Three Doshas">
              Ayurveda teaches that every person is made of a unique combination of three fundamental bio-energies called Doshas: <strong>Vata</strong> (Air + Ether), <strong>Pitta</strong> (Fire + Water), and <strong>Kapha</strong> (Earth + Water). Your unique constitution, called <em>Prakriti</em>, is determined at birth and influences your physical characteristics, personality, and health tendencies.
            </Section>

            <Section title="Five Elements (Pancha Mahabhutas)">
              Everything in the universe, including the human body, is composed of five elements: Earth (Prithvi), Water (Jala), Fire (Agni), Air (Vayu), and Ether (Akasha). These combine to form the three doshas and govern all processes in nature and the body.
            </Section>

            <Section title="Agni — The Digestive Fire">
              Agni is the digestive fire responsible for breaking down food and transforming it into energy. Strong Agni means good health; weak Agni leads to accumulation of toxins (Ama). Ayurveda places enormous importance on maintaining a healthy digestive fire through proper diet and lifestyle.
            </Section>

            <Section title="Dinacharya — Daily Routine">
              Ayurveda recommends a structured daily routine aligned with nature's rhythms. This includes waking before sunrise, tongue scraping, oil pulling, self-massage (Abhyanga), yoga, meditation, and eating meals at consistent times.
            </Section>

            <Section title="Disclaimer">
              This app is for educational and informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified Ayurvedic practitioner or healthcare provider for personalized health guidance.
            </Section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h2 className="text-xl font-display font-bold text-foreground mb-2">{title}</h2>
    <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
  </div>
);

export default About;
