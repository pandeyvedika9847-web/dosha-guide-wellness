import yogaTreePose from "@/assets/yoga-tree-pose.jpg";
import yogaCobraPose from "@/assets/yoga-cobra-pose.jpg";
import yogaWarriorPose from "@/assets/yoga-warrior-pose.jpg";
import yogaChildPose from "@/assets/yoga-child-pose.jpg";
import yogaSunSalutation from "@/assets/yoga-sun-salutation.jpg";
import yogaShoulderStand from "@/assets/yoga-shoulder-stand.jpg";
import yogaCamelPose from "@/assets/yoga-camel-pose.jpg";

export interface YogaPose {
  name: string;
  sanskrit: string;
  image: string;
  benefits: string[];
  duration: string;
  instructions: string;
}

export interface DoshaInfo {
  name: string;
  sanskrit: string;
  element: string;
  color: string;
  colorClass: string;
  qualities: string[];
  description: string;
  bodyType: string;
  personality: string;
  imbalanceSigns: string[];
  balancingFoods: string[];
  avoidFoods: string[];
  herbs: string[];
  yogaPoses: YogaPose[];
  pranayama: string[];
  dailyRoutine: string[];
  seasons: string;
}

export const doshaData: Record<string, DoshaInfo> = {
  vata: {
    name: "Vata",
    sanskrit: "वात",
    element: "Air + Ether",
    color: "hsl(210, 70%, 70%)",
    colorClass: "text-vata",
    qualities: ["Light", "Dry", "Cold", "Rough", "Subtle", "Mobile"],
    description:
      "Vata is the energy of movement and governs all biological activity. It is the most important of the three doshas because it is the moving force behind Pitta and Kapha. Vata controls breathing, blinking, muscle and tissue movement, heartbeat, and all movements in the cytoplasm and cell membranes.",
    bodyType: "Thin, light frame with prominent joints. Tends to be tall or very short. Dry skin and hair. Cold hands and feet.",
    personality: "Creative, quick-thinking, enthusiastic, and adaptable. When balanced, Vata types are vibrant and full of joy. They learn quickly but may also forget quickly.",
    imbalanceSigns: [
      "Anxiety and restlessness",
      "Dry or chapped skin",
      "Constipation and bloating",
      "Insomnia or light sleep",
      "Joint pain and cracking",
      "Weight loss",
      "Irregular digestion",
      "Feeling cold easily",
    ],
    balancingFoods: [
      "Warm, cooked foods",
      "Sweet fruits (bananas, mangoes, grapes)",
      "Cooked vegetables (sweet potatoes, carrots)",
      "Warm milk with spices",
      "Ghee and healthy oils",
      "Whole grains (rice, wheat, oats)",
      "Nuts and seeds",
      "Warm herbal teas",
    ],
    avoidFoods: [
      "Raw vegetables and salads",
      "Cold or frozen foods",
      "Dried fruits",
      "Bitter and astringent foods",
      "Carbonated drinks",
      "Excessive caffeine",
    ],
    herbs: ["Ashwagandha", "Shatavari", "Brahmi", "Triphala", "Ginger", "Cinnamon"],
    yogaPoses: [
      {
        name: "Tree Pose",
        sanskrit: "Vrksasana",
        image: yogaTreePose,
        benefits: ["Improves balance", "Calms the mind", "Strengthens legs", "Grounds Vata energy"],
        duration: "30-60 seconds each side",
        instructions: "Stand on one leg, place the other foot on your inner thigh. Bring hands to prayer position or extend overhead. Focus on a fixed point.",
      },
      {
        name: "Child's Pose",
        sanskrit: "Balasana",
        image: yogaChildPose,
        benefits: ["Deeply calming", "Relieves anxiety", "Stretches back", "Promotes grounding"],
        duration: "1-3 minutes",
        instructions: "Kneel on the floor, sit back on heels, fold forward with arms extended or alongside the body. Rest forehead on the mat.",
      },
      {
        name: "Shoulder Stand",
        sanskrit: "Sarvangasana",
        image: yogaShoulderStand,
        benefits: ["Calms nervous system", "Improves circulation", "Balances thyroid", "Reduces anxiety"],
        duration: "1-3 minutes",
        instructions: "Lie on your back, lift legs and hips overhead, support your back with your hands. Keep legs straight and together.",
      },
    ],
    pranayama: ["Nadi Shodhana (Alternate Nostril Breathing)", "Ujjayi (Ocean Breath)", "Bhramari (Bee Breath)"],
    dailyRoutine: [
      "Wake before sunrise, around 6 AM",
      "Warm oil self-massage (Abhyanga) with sesame oil",
      "Gentle yoga and meditation",
      "Eat warm, nourishing breakfast",
      "Maintain regular meal times",
      "Avoid overstimulation and multitasking",
      "Warm bath before bed",
      "Sleep by 10 PM in a warm room",
    ],
    seasons: "Most aggravated in autumn and early winter. Extra care needed during cold, dry, windy weather.",
  },
  pitta: {
    name: "Pitta",
    sanskrit: "पित्त",
    element: "Fire + Water",
    color: "hsl(45, 90%, 65%)",
    colorClass: "text-pitta",
    qualities: ["Hot", "Sharp", "Light", "Oily", "Liquid", "Spreading"],
    description:
      "Pitta governs digestion, metabolism, and energy production. It controls how we digest foods, thoughts, and experiences. Pitta is responsible for intelligence, courage, and vitality. It transforms food into nutrients and converts sensory perceptions into mental impressions.",
    bodyType: "Medium build with good muscle tone. Warm body temperature. Sensitive, fair or reddish skin. Strong digestion and appetite.",
    personality: "Intelligent, focused, ambitious, and natural leaders. When balanced, Pitta types are sharp-minded, articulate, and organized. They have strong willpower and determination.",
    imbalanceSigns: [
      "Anger and irritability",
      "Acid reflux and heartburn",
      "Skin rashes and inflammation",
      "Excessive body heat",
      "Premature graying or hair loss",
      "Perfectionism and criticism",
      "Loose stools or diarrhea",
      "Burning sensations",
    ],
    balancingFoods: [
      "Cooling foods (cucumber, watermelon)",
      "Sweet and bitter vegetables",
      "Coconut water and coconut oil",
      "Fresh dairy (milk, ghee, butter)",
      "Basmati rice and wheat",
      "Sweet fruits (grapes, pomegranate)",
      "Fresh herbs (cilantro, mint)",
      "Cooling herbal teas",
    ],
    avoidFoods: [
      "Spicy and hot foods",
      "Fermented foods (pickles, vinegar)",
      "Sour fruits (citrus excess)",
      "Red meat",
      "Alcohol and coffee",
      "Fried and oily foods",
    ],
    herbs: ["Shatavari", "Amalaki", "Neem", "Brahmi", "Licorice", "Sandalwood"],
    yogaPoses: [
      {
        name: "Cobra Pose",
        sanskrit: "Bhujangasana",
        image: yogaCobraPose,
        benefits: ["Opens the heart", "Cools emotions", "Strengthens spine", "Releases stored anger"],
        duration: "15-30 seconds, repeat 3 times",
        instructions: "Lie face down, place palms near shoulders. Inhale and lift chest, keeping elbows slightly bent. Gaze forward gently.",
      },
      {
        name: "Camel Pose",
        sanskrit: "Ustrasana",
        image: yogaCamelPose,
        benefits: ["Opens chest and heart", "Releases tension", "Stretches abdomen", "Cools Pitta fire"],
        duration: "30-60 seconds",
        instructions: "Kneel with thighs perpendicular to floor. Lean back, reaching hands to heels. Lift chest and drop head back gently.",
      },
      {
        name: "Child's Pose",
        sanskrit: "Balasana",
        image: yogaChildPose,
        benefits: ["Cooling and calming", "Surrenders control", "Relieves stress", "Balances intensity"],
        duration: "1-5 minutes",
        instructions: "Kneel, sit back on heels, fold forward with arms extended. Rest forehead on mat. Breathe deeply.",
      },
    ],
    pranayama: ["Sheetali (Cooling Breath)", "Sheetkari (Hissing Breath)", "Chandra Bhedana (Left Nostril Breathing)"],
    dailyRoutine: [
      "Wake early, around 5:30 AM",
      "Coconut oil self-massage",
      "Moderate, cooling exercise",
      "Eat regular meals, don't skip",
      "Avoid the midday sun (10 AM - 2 PM)",
      "Take moonlit walks in the evening",
      "Practice gratitude and compassion",
      "Sleep by 10 PM in a cool room",
    ],
    seasons: "Most aggravated in summer and late spring. Extra care needed during hot, humid weather.",
  },
  kapha: {
    name: "Kapha",
    sanskrit: "कफ",
    element: "Earth + Water",
    color: "hsl(330, 60%, 72%)",
    colorClass: "text-kapha",
    qualities: ["Heavy", "Slow", "Steady", "Dense", "Soft", "Cold"],
    description:
      "Kapha provides structure, lubrication, and stability to the body. It governs the physical structure of the body, holding cells together and forming muscle, fat, bone, and sinew. Kapha supplies water to all body parts, moisturizes the skin, and maintains immunity.",
    bodyType: "Larger, sturdy build with wide hips and shoulders. Smooth, oily skin. Thick, lustrous hair. Strong stamina and endurance.",
    personality: "Calm, loving, nurturing, and loyal. When balanced, Kapha types are grounded, patient, and supportive. They have excellent long-term memory and a steady, compassionate nature.",
    imbalanceSigns: [
      "Lethargy and sluggishness",
      "Weight gain and water retention",
      "Excessive sleep",
      "Congestion and mucus",
      "Possessiveness and attachment",
      "Resistance to change",
      "Depression and withdrawal",
      "Slow digestion",
    ],
    balancingFoods: [
      "Light and warm foods",
      "Spicy foods (ginger, turmeric, pepper)",
      "Honey (in moderation, unheated)",
      "Leafy greens and cruciferous vegetables",
      "Beans and legumes",
      "Light grains (barley, millet, quinoa)",
      "Pungent and bitter herbs",
      "Warm water with lemon",
    ],
    avoidFoods: [
      "Heavy and oily foods",
      "Excessive dairy (cheese, cream)",
      "Sweet and sugary foods",
      "Cold drinks and ice cream",
      "Wheat and rice (in excess)",
      "Deep-fried foods",
    ],
    herbs: ["Trikatu", "Guggulu", "Punarnava", "Tulsi", "Turmeric", "Black Pepper"],
    yogaPoses: [
      {
        name: "Sun Salutation",
        sanskrit: "Surya Namaskar",
        image: yogaSunSalutation,
        benefits: ["Energizes the body", "Boosts metabolism", "Full body workout", "Breaks Kapha stagnation"],
        duration: "6-12 rounds",
        instructions: "A flowing sequence of 12 poses coordinated with breath. Start standing, fold forward, step back to plank, lower, cobra, downward dog, step forward, rise.",
      },
      {
        name: "Warrior Pose",
        sanskrit: "Virabhadrasana",
        image: yogaWarriorPose,
        benefits: ["Builds strength", "Increases stamina", "Energizes", "Stimulates circulation"],
        duration: "30-60 seconds each side",
        instructions: "Step one foot back, bend front knee to 90°. Raise arms overhead or extend to sides. Gaze forward with determination.",
      },
      {
        name: "Camel Pose",
        sanskrit: "Ustrasana",
        image: yogaCamelPose,
        benefits: ["Opens chest", "Stimulates digestion", "Stretches entire front body", "Increases energy"],
        duration: "30-60 seconds",
        instructions: "Kneel with thighs perpendicular to floor. Lean back, reaching hands to heels. Lift chest and expand ribcage.",
      },
    ],
    pranayama: ["Kapalabhati (Skull Shining Breath)", "Bhastrika (Bellows Breath)", "Surya Bhedana (Right Nostril Breathing)"],
    dailyRoutine: [
      "Wake before 6 AM (before Kapha time)",
      "Dry brush massage (Garshana) before bathing",
      "Vigorous exercise in the morning",
      "Light breakfast or skip if not hungry",
      "Stay active throughout the day",
      "Avoid daytime napping",
      "Try new activities and experiences",
      "Sleep by 10 PM, avoid oversleeping",
    ],
    seasons: "Most aggravated in late winter and spring. Extra care needed during cold, wet, cloudy weather.",
  },
};
