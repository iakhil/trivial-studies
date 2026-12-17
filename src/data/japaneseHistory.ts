import type { JeopardyTopic } from "./jeopardyTopics";

export const japaneseHistoryTopic: JeopardyTopic = {
  title: "Japanese History",
  intro: "Explore early Japan, the imperial court, samurai government, the Edo period, and the transformation of modern Japan.",
  groups: [
    {
      name: "Early Japan",
      cards: [
        {
          prompt: "Which prehistoric Japanese culture is known for pottery decorated with cord impressions?",
          answer: "The Jomon culture.",
        },
        {
          prompt: "Which period followed the Jomon and saw wet-rice farming spread through much of Japan?",
          answer: "The Yayoi period.",
        },
        {
          prompt: "What name is given to the large burial mounds, sometimes shaped like keyholes, built for early Japanese elites?",
          answer: "Kofun.",
        },
        {
          prompt: "Which religion reached Japan from the Korean peninsula in the sixth century and influenced its temples and art?",
          answer: "Buddhism.",
        },
        {
          prompt: "Which city, then called Heijo-kyo, became Japan's capital in 710?",
          answer: "Nara.",
        },
      ],
    },
    {
      name: "The Imperial Court",
      cards: [
        {
          prompt: "What city was founded as Heian-kyo in 794 and became the seat of Japan's imperial court?",
          answer: "Kyoto.",
        },
        {
          prompt: "Which court lady wrote The Tale of Genji in the early eleventh century?",
          answer: "Murasaki Shikibu.",
        },
        {
          prompt: "Who wrote The Pillow Book, a collection of observations about life at the Heian court?",
          answer: "Sei Shonagon.",
        },
        {
          prompt: "Which aristocratic family dominated much of Heian politics through regencies and marriage ties to the imperial family?",
          answer: "The Fujiwara family.",
        },
        {
          prompt: "What collective term names the hiragana and katakana syllabaries that developed alongside Chinese characters in Japanese writing?",
          answer: "Kana.",
        },
      ],
    },
    {
      name: "Samurai And Shoguns",
      cards: [
        {
          prompt: "Which warrior established the Kamakura military government and received the title of shogun in 1192?",
          answer: "Minamoto no Yoritomo.",
        },
        {
          prompt: "What term names the warrior class that served Japan's military rulers?",
          answer: "Samurai.",
        },
        {
          prompt: "Which empire attempted invasions of Japan in 1274 and 1281 under Kublai Khan?",
          answer: "The Mongol Empire.",
        },
        {
          prompt: "What title was used for the powerful territorial lords of feudal Japan?",
          answer: "Daimyo.",
        },
        {
          prompt: "What name, meaning Warring States, describes Japan's era of rival warlords before unification in the late sixteenth century?",
          answer: "The Sengoku period.",
        },
      ],
    },
    {
      name: "Unification And Edo",
      cards: [
        {
          prompt: "Which warlord began a major campaign to unify Japan before his death at Honno-ji in 1582?",
          answer: "Oda Nobunaga.",
        },
        {
          prompt: "Which successor to Oda Nobunaga completed the unification of much of Japan and launched invasions of Korea in the 1590s?",
          answer: "Toyotomi Hideyoshi.",
        },
        {
          prompt: "Which leader won the Battle of Sekigahara in 1600 and became shogun in 1603?",
          answer: "Tokugawa Ieyasu.",
        },
        {
          prompt: "What modern city was called Edo and served as the headquarters of the Tokugawa shogunate?",
          answer: "Tokyo.",
        },
        {
          prompt: "What island trading post in Nagasaki housed Dutch merchants during much of the Edo period?",
          answer: "Dejima.",
        },
      ],
    },
    {
      name: "Modern Transformations",
      cards: [
        {
          prompt: "Which American naval officer arrived in Japan with the Black Ships in 1853?",
          answer: "Commodore Matthew Perry.",
        },
        {
          prompt: "What 1868 political transformation ended shogunate rule and restored governing authority to the emperor?",
          answer: "The Meiji Restoration.",
        },
        {
          prompt: "Which war of 1904–1905 pitted Japan against the Russian Empire?",
          answer: "The Russo-Japanese War.",
        },
        {
          prompt: "In what year did Japan formally surrender at the end of World War II?",
          answer: "1945.",
        },
        {
          prompt: "Which city hosted the 1964 Summer Olympics, the first Summer Games held in Asia?",
          answer: "Tokyo.",
        },
      ],
    },
  ],
};
