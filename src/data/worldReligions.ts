import type { JeopardyTopic } from "./jeopardyTopics";

export const worldReligionsTopic: JeopardyTopic = {
  title: "World Religions",
  intro: "Study sacred texts, religious figures, places of worship, festivals, and practices across several traditions.",
  groups: [
    {
      name: "Sacred Texts",
      cards: [
        {
          prompt: "What is the central sacred scripture of Islam?",
          answer: "The Quran.",
        },
        {
          prompt: "What name refers to the first five books of the Hebrew Bible?",
          answer: "The Torah.",
        },
        {
          prompt: "Which section of the Christian Bible contains the four canonical Gospels?",
          answer: "The New Testament.",
        },
        {
          prompt: "Which Hindu scripture presents a dialogue between Krishna and Arjuna on a battlefield?",
          answer: "The Bhagavad Gita.",
        },
        {
          prompt: "What is the central Sikh scripture, revered as the eternal Guru?",
          answer: "The Guru Granth Sahib.",
        },
      ],
    },
    {
      name: "Religious Figures",
      cards: [
        {
          prompt: "Which teacher is commonly known as the historical Buddha?",
          answer: "Siddhartha Gautama, also called Shakyamuni.",
        },
        {
          prompt: "Who founded the Sikh tradition and was the first of its ten human Gurus?",
          answer: "Guru Nanak.",
        },
        {
          prompt: "Whom do Muslims regard as the final prophet?",
          answer: "Muhammad.",
        },
        {
          prompt: "Which figure's life, teachings, death, and resurrection are central to Christian faith?",
          answer: "Jesus Christ.",
        },
        {
          prompt: "According to the Book of Exodus, who led the Israelites out of Egypt?",
          answer: "Moses.",
        },
      ],
    },
    {
      name: "Sacred Places",
      cards: [
        {
          prompt: "What is a Jewish house of worship commonly called?",
          answer: "A synagogue.",
        },
        {
          prompt: "What is a Muslim house of worship commonly called in English?",
          answer: "A mosque.",
        },
        {
          prompt: "What is a Sikh place of worship called?",
          answer: "A gurdwara.",
        },
        {
          prompt: "In which Indian city is the Sikh Golden Temple, or Harmandir Sahib?",
          answer: "Amritsar.",
        },
        {
          prompt: "Which Indian city contains the Mahabodhi Temple, associated with the Buddha's enlightenment?",
          answer: "Bodh Gaya.",
        },
      ],
    },
    {
      name: "Festivals And Calendars",
      cards: [
        {
          prompt: "Which Jewish festival commemorates the Exodus from Egypt?",
          answer: "Passover, or Pesach.",
        },
        {
          prompt: "Which Christian festival celebrates the resurrection of Jesus?",
          answer: "Easter.",
        },
        {
          prompt: "What is the Islamic month of fasting from dawn to sunset?",
          answer: "Ramadan.",
        },
        {
          prompt: "Which Hindu spring festival is especially associated with throwing colored powders?",
          answer: "Holi.",
        },
        {
          prompt: "Which Buddhist festival commemorates the Buddha's birth, enlightenment, and passing in many traditions?",
          answer: "Vesak.",
        },
      ],
    },
    {
      name: "Practices And Ideas",
      cards: [
        {
          prompt: "What is the Islamic pilgrimage to Mecca that is one of the Five Pillars?",
          answer: "The Hajj.",
        },
        {
          prompt: "What is the Jewish weekly day of rest, observed from Friday evening to Saturday evening?",
          answer: "Shabbat, or the Sabbath.",
        },
        {
          prompt: "What term in Hindu traditions refers to liberation from the cycle of rebirth?",
          answer: "Moksha.",
        },
        {
          prompt: "What eight-part path is taught in Buddhism as the way to the cessation of suffering?",
          answer: "The Noble Eightfold Path.",
        },
        {
          prompt: "What is the free community kitchen or meal at a Sikh gurdwara called?",
          answer: "Langar.",
        },
      ],
    },
  ],
};
