import type { JeopardyTopic } from "./jeopardyTopics";

export const musicTopic: JeopardyTopic = {
  title: "Music",
  intro: "Study musical instruments, notation, classical composers, jazz, and popular music.",
  groups: [
    {
      name: "Instruments",
      cards: [
        {
          prompt: "Which orchestral string instrument is held between the knees and supported by an endpin?",
          answer: "The cello.",
        },
        {
          prompt: "Which woodwind instrument uses a single reed and a typically cylindrical bore, unlike the conical saxophone?",
          answer: "The clarinet.",
        },
        {
          prompt: "Which brass instrument commonly changes pitch with a long sliding tube?",
          answer: "The trombone.",
        },
        {
          prompt: "Which keyboard instrument produces sound when hammers strike strings?",
          answer: "The piano.",
        },
        {
          prompt: "Which Indian plucked string instrument is strongly associated with Ravi Shankar?",
          answer: "The sitar.",
        },
      ],
    },
    {
      name: "Reading Music",
      cards: [
        {
          prompt: "What Italian term indicates that music should gradually grow louder?",
          answer: "Crescendo.",
        },
        {
          prompt: "What word describes the speed of a piece of music?",
          answer: "Tempo.",
        },
        {
          prompt: "How many lines make up a standard musical staff?",
          answer: "Five.",
        },
        {
          prompt: "What musical symbol raises a note by one semitone?",
          answer: "A sharp.",
        },
        {
          prompt: "What interval separates two notes when the higher note has twice the frequency of the lower one?",
          answer: "An octave.",
        },
      ],
    },
    {
      name: "Classical Composers",
      cards: [
        {
          prompt: "Who composed the four violin concertos collectively known as The Four Seasons?",
          answer: "Antonio Vivaldi.",
        },
        {
          prompt: "Who composed the Moonlight Sonata and nine numbered symphonies?",
          answer: "Ludwig van Beethoven.",
        },
        {
          prompt: "Which composer wrote the ballets Swan Lake and The Nutcracker?",
          answer: "Pyotr Ilyich Tchaikovsky.",
        },
        {
          prompt: "Which Polish-born composer is especially associated with piano nocturnes, mazurkas, and polonaises?",
          answer: "Frédéric Chopin.",
        },
        {
          prompt: "Which Baroque composer wrote the Brandenburg Concertos?",
          answer: "Johann Sebastian Bach.",
        },
      ],
    },
    {
      name: "Jazz And Blues",
      cards: [
        {
          prompt: "Which Louisiana city is widely recognized as the birthplace of jazz?",
          answer: "New Orleans.",
        },
        {
          prompt: "Which jazz trumpeter and singer was nicknamed Satchmo?",
          answer: "Louis Armstrong.",
        },
        {
          prompt: "Which jazz pianist and bandleader composed Mood Indigo?",
          answer: "Duke Ellington.",
        },
        {
          prompt: "Which jazz singer was known as the First Lady of Song?",
          answer: "Ella Fitzgerald.",
        },
        {
          prompt: "A standard blues progression is commonly organized into how many bars?",
          answer: "Twelve.",
        },
      ],
    },
    {
      name: "Rock And Pop",
      cards: [
        {
          prompt: "Which English city was home to the formation of the Beatles?",
          answer: "Liverpool.",
        },
        {
          prompt: "Who was Queen's lead singer on Bohemian Rhapsody?",
          answer: "Freddie Mercury.",
        },
        {
          prompt: "Which American singer recorded the 1982 album Thriller?",
          answer: "Michael Jackson.",
        },
        {
          prompt: "Which Jamaican musician recorded One Love and Three Little Birds with the Wailers?",
          answer: "Bob Marley.",
        },
        {
          prompt: "Which singer's 1967 recording of Respect became a signature song of her career?",
          answer: "Aretha Franklin.",
        },
      ],
    },
  ],
};
