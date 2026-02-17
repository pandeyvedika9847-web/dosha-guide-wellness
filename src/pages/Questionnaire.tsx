import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Leaf } from "lucide-react";

const questions = [
  {
    q: "How would you describe your body frame?",
    options: [
      { text: "Thin and light", dosha: "vata" },
      { text: "Medium and muscular", dosha: "pitta" },
      { text: "Large and sturdy", dosha: "kapha" },
    ],
  },
  {
    q: "How is your skin typically?",
    options: [
      { text: "Dry and rough", dosha: "vata" },
      { text: "Warm and sensitive", dosha: "pitta" },
      { text: "Oily and smooth", dosha: "kapha" },
    ],
  },
  {
    q: "How do you handle stress?",
    options: [
      { text: "I become anxious and worried", dosha: "vata" },
      { text: "I become irritable and angry", dosha: "pitta" },
      { text: "I withdraw and become lethargic", dosha: "kapha" },
    ],
  },
  {
    q: "How is your digestion?",
    options: [
      { text: "Irregular, sometimes gas or bloating", dosha: "vata" },
      { text: "Strong, sometimes acid reflux", dosha: "pitta" },
      { text: "Slow but steady", dosha: "kapha" },
    ],
  },
  {
    q: "How is your sleep pattern?",
    options: [
      { text: "Light, I wake up easily", dosha: "vata" },
      { text: "Moderate, sometimes disturbed", dosha: "pitta" },
      { text: "Deep and heavy, hard to wake up", dosha: "kapha" },
    ],
  },
  {
    q: "How is your appetite?",
    options: [
      { text: "Variable, sometimes I forget to eat", dosha: "vata" },
      { text: "Strong, I get irritable if I miss meals", dosha: "pitta" },
      { text: "Steady, I can skip meals easily", dosha: "kapha" },
    ],
  },
  {
    q: "What weather do you dislike the most?",
    options: [
      { text: "Cold and windy", dosha: "vata" },
      { text: "Hot and humid", dosha: "pitta" },
      { text: "Cold and damp", dosha: "kapha" },
    ],
  },
];

const Questionnaire = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState({ vata: 0, pitta: 0, kapha: 0 });

  const handleAnswer = (dosha: string) => {
    const newScores = { ...scores, [dosha]: scores[dosha as keyof typeof scores] + 1 };
    setScores(newScores);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const total = newScores.vata + newScores.pitta + newScores.kapha;
      const doshaResult = {
        vata: Math.round((newScores.vata / total) * 100),
        pitta: Math.round((newScores.pitta / total) * 100),
        kapha: Math.round((newScores.kapha / total) * 100),
      };
      localStorage.setItem("ayur_dosha", JSON.stringify(doshaResult));
      navigate("/dashboard");
    }
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg animate-fade-in">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Prakriti Analysis</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Question {current + 1} of {questions.length}
          </p>
        </div>

        <Progress value={progress} className="mb-6 h-2" />

        <div className="bg-card p-8 rounded-2xl shadow-[var(--shadow-soft)]">
          <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
            {questions[current].q}
          </h2>

          <div className="space-y-3">
            {questions[current].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.dosha)}
                className="w-full p-4 text-left rounded-xl border border-border bg-background hover:bg-accent hover:border-primary/30 transition-all duration-200 text-foreground"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
