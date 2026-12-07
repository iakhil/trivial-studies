import type { JeopardyTopic } from "./jeopardyTopics";

export const chineseHistoryTopic: JeopardyTopic = {
  title: "Chinese History",
  intro: "Study early dynasties, imperial government, inventions, cultural traditions, and the upheavals of modern Chinese history.",
  groups: [
    {
      name: "Early Dynasties",
      cards: [
        {
          prompt: "What inscribed animal bones and turtle shells used for divination preserve early Chinese writing from the Shang dynasty?",
          answer: "Oracle bones.",
        },
        {
          prompt: "What concept, used by the Zhou to justify their rule, held that Heaven could grant or withdraw a ruler's right to govern?",
          answer: "The Mandate of Heaven.",
        },
        {
          prompt: "Which ruler unified the rival Chinese states in 221 BCE and became the first Qin emperor?",
          answer: "Qin Shi Huang.",
        },
        {
          prompt: "Which dynasty was founded by Liu Bang, later known as Emperor Gaozu, after the fall of the Qin?",
          answer: "The Han dynasty.",
        },
        {
          prompt: "Which three rival states gave China's Three Kingdoms period its name?",
          answer: "Wei, Shu, and Wu.",
        },
      ],
    },
    {
      name: "Imperial Rule",
      cards: [
        {
          prompt: "Which woman ruled China as emperor in her own name from 690 to 705?",
          answer: "Wu Zetian.",
        },
        {
          prompt: "What system selected many imperial officials through competitive tests of learning, especially the Confucian classics?",
          answer: "The imperial civil service examination system.",
        },
        {
          prompt: "Which people established China's Yuan dynasty under Kublai Khan?",
          answer: "The Mongols.",
        },
        {
          prompt: "What walled palace complex in Beijing served as the imperial residence during the Ming and Qing dynasties?",
          answer: "The Forbidden City.",
        },
        {
          prompt: "Which dynasty was China's last, ending with the emperor's abdication in 1912?",
          answer: "The Qing dynasty.",
        },
      ],
    },
    {
      name: "Inventions And Trade",
      cards: [
        {
          prompt: "What name describes the network of overland trade routes that linked China with Central Asia and lands farther west?",
          answer: "The Silk Road, or Silk Roads.",
        },
        {
          prompt: "Which Han court official is traditionally credited with improving papermaking and reporting his process in 105 CE?",
          answer: "Cai Lun.",
        },
        {
          prompt: "Which Song-era inventor developed movable printing type made from clay in the eleventh century?",
          answer: "Bi Sheng.",
        },
        {
          prompt: "Which Ming admiral led seven major maritime expeditions into the Indian Ocean in the early 1400s?",
          answer: "Zheng He.",
        },
        {
          prompt: "What major north-south waterway system was unified and greatly expanded under the Sui dynasty to transport goods and grain?",
          answer: "The Grand Canal.",
        },
      ],
    },
    {
      name: "Philosophy And Literature",
      cards: [
        {
          prompt: "Which philosophical tradition associated with Kongzi emphasizes moral cultivation, ritual, and proper social relationships?",
          answer: "Confucianism.",
        },
        {
          prompt: "To which sage is the Dao De Jing, or Tao Te Ching, traditionally attributed?",
          answer: "Laozi, also spelled Lao Tzu.",
        },
        {
          prompt: "Which military strategist is traditionally credited with writing The Art of War?",
          answer: "Sun Tzu, also spelled Sunzi.",
        },
        {
          prompt: "Which Han historian wrote the Shiji, commonly translated as Records of the Grand Historian?",
          answer: "Sima Qian.",
        },
        {
          prompt: "Which Qing-era writer is credited with the core of Dream of the Red Chamber, also known as The Story of the Stone?",
          answer: "Cao Xueqin.",
        },
      ],
    },
    {
      name: "Revolution And Republic",
      cards: [
        {
          prompt: "Which 1842 treaty ended the First Opium War between Britain and Qing China?",
          answer: "The Treaty of Nanjing, also spelled Nanking.",
        },
        {
          prompt: "Who became the first provisional president of the Republic of China on January 1, 1912?",
          answer: "Sun Yat-sen.",
        },
        {
          prompt: "What name is given to the Chinese Communist forces' series of military retreats during the mid-1930s?",
          answer: "The Long March.",
        },
        {
          prompt: "On what date did Mao Zedong proclaim the founding of the People's Republic of China?",
          answer: "October 1, 1949.",
        },
        {
          prompt: "What political campaign launched by Mao Zedong in 1966 mobilized Red Guards and brought widespread persecution and social upheaval?",
          answer: "The Cultural Revolution.",
        },
      ],
    },
  ],
};
