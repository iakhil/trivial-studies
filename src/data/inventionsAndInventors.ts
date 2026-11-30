import type { JeopardyTopic } from "./jeopardyTopics";

export const inventionsAndInventorsTopic: JeopardyTopic = {
  title: "Inventions & Inventors",
  intro: "Study the people and devices behind advances in communication, transportation, industry, and everyday life.",
  groups: [
    {
      name: "Communication",
      cards: [
        {
          prompt: "Which German printer developed a movable metal type printing system in Europe in the 1400s?",
          answer: "Johannes Gutenberg.",
        },
        {
          prompt: "Who received a landmark U.S. telephone patent in 1876 and worked with assistant Thomas Watson?",
          answer: "Alexander Graham Bell.",
        },
        {
          prompt: "Which telegraph code represents letters with combinations of dots and dashes?",
          answer: "Morse code.",
        },
        {
          prompt: "Which French educator developed a tactile reading system based on cells of raised dots?",
          answer: "Louis Braille.",
        },
        {
          prompt: "Which Italian radio pioneer shared the 1909 Nobel Prize in Physics with Karl Ferdinand Braun?",
          answer: "Guglielmo Marconi.",
        },
      ],
    },
    {
      name: "Transportation",
      cards: [
        {
          prompt: "Which brothers made controlled, sustained flights in a powered airplane near Kitty Hawk in 1903?",
          answer: "Orville and Wilbur Wright.",
        },
        {
          prompt: "Which German engineer patented the three-wheeled Patent-Motorwagen in 1886?",
          answer: "Carl Benz, also spelled Karl Benz.",
        },
        {
          prompt: "Which engineer gave his name to the compression-ignition diesel engine?",
          answer: "Rudolf Diesel.",
        },
        {
          prompt: "Which French brothers demonstrated hot-air balloons in 1783?",
          answer: "Joseph-Michel and Jacques-Étienne Montgolfier.",
        },
        {
          prompt: "Which American inventor developed a railway air brake and founded an electrical company bearing his name?",
          answer: "George Westinghouse.",
        },
      ],
    },
    {
      name: "Everyday Inventions",
      cards: [
        {
          prompt: "Which inventor patented a practical mechanical dishwasher in 1886?",
          answer: "Josephine Cochrane.",
        },
        {
          prompt: "Which woman patented a vehicle window-cleaning device in 1903 that became an early windshield wiper?",
          answer: "Mary Anderson.",
        },
        {
          prompt: "Which Raytheon engineer developed microwave cooking after experimenting with a magnetron?",
          answer: "Percy Spencer.",
        },
        {
          prompt: "Which Swiss engineer developed the hook-and-loop fastener marketed as Velcro after studying burrs?",
          answer: "George de Mestral.",
        },
        {
          prompt: "Which Hungarian-born inventor's surname became a common British term for a ballpoint pen?",
          answer: "László Bíró.",
        },
      ],
    },
    {
      name: "Industry And Manufacturing",
      cards: [
        {
          prompt: "Which Scottish engineer improved steam-engine efficiency by introducing a separate condenser?",
          answer: "James Watt.",
        },
        {
          prompt: "Which English inventor is associated with the spinning jenny?",
          answer: "James Hargreaves.",
        },
        {
          prompt: "Which French inventor gave his name to a loom mechanism controlled by punched cards?",
          answer: "Joseph-Marie Jacquard.",
        },
        {
          prompt: "Which American inventor patented a cotton gin in 1794?",
          answer: "Eli Whitney.",
        },
        {
          prompt: "Which English inventor gave his name to a steelmaking process that blows air through molten pig iron?",
          answer: "Henry Bessemer.",
        },
      ],
    },
    {
      name: "Scientific Devices And Materials",
      cards: [
        {
          prompt: "Which physicist discovered X-rays in 1895?",
          answer: "Wilhelm Conrad Röntgen.",
        },
        {
          prompt: "Which American scientist and statesman developed the lightning rod?",
          answer: "Benjamin Franklin.",
        },
        {
          prompt: "Which Italian scientist developed the voltaic pile, an early electric battery?",
          answer: "Alessandro Volta.",
        },
        {
          prompt: "Which physicist demonstrated the first working laser, using ruby, in 1960?",
          answer: "Theodore Maiman.",
        },
        {
          prompt: "Which DuPont chemist's research led to the strong synthetic fiber Kevlar?",
          answer: "Stephanie Kwolek.",
        },
      ],
    },
  ],
};
