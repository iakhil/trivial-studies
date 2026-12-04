import type { JeopardyTopic } from "./jeopardyTopics";

export const classicalMusicTopic: JeopardyTopic = {
  title: "Classical Music",
  intro: "Study composers, concert works, musical forms, and ensembles from the Baroque era through the twentieth century.",
  groups: [
    {
      name: "Baroque Music",
      cards: [
        {
          prompt: "Which composer wrote the Goldberg Variations for keyboard?",
          answer: "Johann Sebastian Bach.",
        },
        {
          prompt: "Which George Frideric Handel oratorio includes the Hallelujah chorus?",
          answer: "Messiah.",
        },
        {
          prompt: "Which German Baroque composer wrote the famous Canon in D?",
          answer: "Johann Pachelbel.",
        },
        {
          prompt: "Which Venetian composer and violinist was nicknamed the Red Priest?",
          answer: "Antonio Vivaldi.",
        },
        {
          prompt: "Which keyboard instrument common in Baroque music produces sound by plucking strings?",
          answer: "The harpsichord.",
        },
      ],
    },
    {
      name: "Haydn, Mozart, And Beethoven",
      cards: [
        {
          prompt: "Which composer wrote Symphony No. 94, nicknamed the Surprise?",
          answer: "Joseph Haydn.",
        },
        {
          prompt: "Which Mozart serenade has a German title meaning A Little Night Music?",
          answer: "Eine kleine Nachtmusik.",
        },
        {
          prompt: "Which numbered Beethoven symphony is nicknamed the Eroica?",
          answer: "Symphony No. 3.",
        },
        {
          prompt: "Which Beethoven symphony includes a choral setting of Friedrich Schiller's Ode to Joy in its finale?",
          answer: "Symphony No. 9.",
        },
        {
          prompt: "Which composer left his Requiem in D minor unfinished at his death in 1791?",
          answer: "Wolfgang Amadeus Mozart.",
        },
      ],
    },
    {
      name: "Romantic Works And Composers",
      cards: [
        {
          prompt: "Which French composer wrote Symphonie fantastique, a program symphony about an artist's visions?",
          answer: "Hector Berlioz.",
        },
        {
          prompt: "Felix Mendelssohn's famous Wedding March comes from incidental music for which Shakespeare play?",
          answer: "A Midsummer Night's Dream.",
        },
        {
          prompt: "Which Austrian composer set Goethe's poem Erlkönig, or The Erlking, as a song for voice and piano?",
          answer: "Franz Schubert.",
        },
        {
          prompt: "Which pianist and composer, born Clara Wieck, wrote a Piano Concerto in A minor while still a teenager?",
          answer: "Clara Schumann.",
        },
        {
          prompt: "Which Czech composer wrote Symphony No. 9, subtitled From the New World?",
          answer: "Antonín Dvořák.",
        },
      ],
    },
    {
      name: "Twentieth-Century Sounds",
      cards: [
        {
          prompt: "Which French composer wrote La mer, three orchestral sketches inspired by the sea?",
          answer: "Claude Debussy.",
        },
        {
          prompt: "Which Maurice Ravel orchestral work builds over a repeating snare-drum rhythm?",
          answer: "Boléro.",
        },
        {
          prompt: "Which Gustav Holst orchestral suite includes Mars, the Bringer of War and Jupiter, the Bringer of Jollity?",
          answer: "The Planets.",
        },
        {
          prompt: "Who composed the ballet The Rite of Spring, first performed in Paris in 1913?",
          answer: "Igor Stravinsky.",
        },
        {
          prompt: "Whose Symphony No. 1 received its premiere from the Chicago Symphony Orchestra in 1933, making her the first Black woman to have a symphony performed by a major American orchestra?",
          answer: "Florence Price.",
        },
      ],
    },
    {
      name: "Forms And Ensembles",
      cards: [
        {
          prompt: "What musical genre typically features a solo instrument accompanied by an orchestra?",
          answer: "A concerto.",
        },
        {
          prompt: "Which four instruments make up a standard string quartet?",
          answer: "Two violins, a viola, and a cello.",
        },
        {
          prompt: "What is an elaborate solo passage, often near the end of a concerto movement, called?",
          answer: "A cadenza.",
        },
        {
          prompt: "What contrapuntal musical form begins with a subject introduced successively by different voices?",
          answer: "A fugue.",
        },
        {
          prompt: "What musical form alternates a recurring main theme with contrasting episodes, as in ABACA?",
          answer: "Rondo form.",
        },
      ],
    },
  ],
};
