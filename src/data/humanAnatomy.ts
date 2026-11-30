import type { JeopardyTopic } from "./jeopardyTopics";

export const humanAnatomyTopic: JeopardyTopic = {
  title: "Human Anatomy",
  intro: "Study the bones, muscles, organs, and body systems that make up human anatomy.",
  groups: [
    {
      name: "Bones And Muscles",
      cards: [
        {
          prompt: "What is the anatomical name for the thigh bone, the longest bone in the human body?",
          answer: "The femur.",
        },
        {
          prompt: "What is the anatomical name for the kneecap?",
          answer: "The patella.",
        },
        {
          prompt: "What connective tissues attach muscles to bones?",
          answer: "Tendons.",
        },
        {
          prompt: "What connective tissues connect bones to other bones at joints?",
          answer: "Ligaments.",
        },
        {
          prompt: "Which dome-shaped muscle beneath the lungs is the main muscle used in breathing?",
          answer: "The diaphragm.",
        },
      ],
    },
    {
      name: "Heart And Blood Vessels",
      cards: [
        {
          prompt: "How many chambers does a typical human heart have?",
          answer: "Four: two atria and two ventricles.",
        },
        {
          prompt: "Which heart chamber pumps blood into the aorta?",
          answer: "The left ventricle.",
        },
        {
          prompt: "What are blood vessels that carry blood away from the heart called?",
          answer: "Arteries.",
        },
        {
          prompt: "What are blood vessels that return blood to the heart called?",
          answer: "Veins.",
        },
        {
          prompt: "What tiny blood vessels allow exchange of gases and nutrients between blood and body tissues?",
          answer: "Capillaries.",
        },
      ],
    },
    {
      name: "Breathing And Digestion",
      cards: [
        {
          prompt: "What tiny air sacs in the lungs are the main sites of gas exchange?",
          answer: "Alveoli.",
        },
        {
          prompt: "What is the anatomical name for the windpipe?",
          answer: "The trachea.",
        },
        {
          prompt: "What muscular tube carries swallowed food from the throat to the stomach?",
          answer: "The esophagus.",
        },
        {
          prompt: "In which part of the digestive tract does most nutrient absorption occur?",
          answer: "The small intestine.",
        },
        {
          prompt: "Which organ produces bile to help digest fats?",
          answer: "The liver.",
        },
      ],
    },
    {
      name: "Brain And Senses",
      cards: [
        {
          prompt: "Which two structures make up the central nervous system?",
          answer: "The brain and spinal cord.",
        },
        {
          prompt: "Which part of the brain helps coordinate movement and balance?",
          answer: "The cerebellum.",
        },
        {
          prompt: "What light-sensitive layer at the back of the eye contains rods and cones?",
          answer: "The retina.",
        },
        {
          prompt: "What colored part of the eye controls the size of the pupil?",
          answer: "The iris.",
        },
        {
          prompt: "What spiral-shaped structure in the inner ear contains sensory cells for hearing?",
          answer: "The cochlea.",
        },
      ],
    },
    {
      name: "Organs And Tissues",
      cards: [
        {
          prompt: "Which paired organs filter blood and produce urine?",
          answer: "The kidneys.",
        },
        {
          prompt: "What is the functional filtering unit of a kidney called?",
          answer: "A nephron.",
        },
        {
          prompt: "Which organ stores bile between meals?",
          answer: "The gallbladder.",
        },
        {
          prompt: "What is the outermost layer of the skin called?",
          answer: "The epidermis.",
        },
        {
          prompt: "What type of muscle tissue forms the muscular wall of the heart?",
          answer: "Cardiac muscle.",
        },
      ],
    },
  ],
};
