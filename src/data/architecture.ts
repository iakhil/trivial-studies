import type { JeopardyTopic } from "./jeopardyTopics";

export const architectureTopic: JeopardyTopic = {
  title: "Architecture",
  intro: "Study architectural styles, structural terms, famous buildings, architects, and construction materials.",
  groups: [
    {
      name: "Architectural Styles",
      cards: [
        {
          prompt: "Which medieval European architectural style is associated with pointed arches, ribbed vaults, and flying buttresses?",
          answer: "Gothic.",
        },
        {
          prompt: "Which medieval European style preceding Gothic architecture is associated with rounded arches and thick masonry walls?",
          answer: "Romanesque.",
        },
        {
          prompt: "Which dramatic European style associated with the 1600s often uses sweeping curves and rich ornament?",
          answer: "Baroque.",
        },
        {
          prompt: "Which decorative style of the 1920s and 1930s is associated with geometric ornament and the Chrysler Building?",
          answer: "Art Deco.",
        },
        {
          prompt: "Which architectural movement is strongly associated with massive forms and exposed concrete?",
          answer: "Brutalism.",
        },
      ],
    },
    {
      name: "Structural Vocabulary",
      cards: [
        {
          prompt: "What wedge-shaped stone sits at the crown of a masonry arch?",
          answer: "The keystone.",
        },
        {
          prompt: "What is a curved roof structure that extends an arch over a space called?",
          answer: "A vault.",
        },
        {
          prompt: "What rounded roof structure often has the shape of part of a sphere?",
          answer: "A dome.",
        },
        {
          prompt: "What projecting support strengthens a wall against sideways forces?",
          answer: "A buttress.",
        },
        {
          prompt: "What horizontal structural member spans an opening such as a door or window?",
          answer: "A lintel.",
        },
      ],
    },
    {
      name: "Famous Buildings",
      cards: [
        {
          prompt: "In which Indian city is the Taj Mahal?",
          answer: "Agra.",
        },
        {
          prompt: "Which temple dedicated to Athena stands on the Acropolis in Athens?",
          answer: "The Parthenon.",
        },
        {
          prompt: "Which ancient Roman building has a large concrete dome with a circular opening called an oculus?",
          answer: "The Pantheon.",
        },
        {
          prompt: "In which country is the temple complex of Angkor Wat?",
          answer: "Cambodia.",
        },
        {
          prompt: "In which city is the Burj Khalifa skyscraper?",
          answer: "Dubai.",
        },
      ],
    },
    {
      name: "Architects",
      cards: [
        {
          prompt: "Who designed Fallingwater, the Pennsylvania house built above a waterfall?",
          answer: "Frank Lloyd Wright.",
        },
        {
          prompt: "Which Danish architect designed the Sydney Opera House?",
          answer: "Jørn Utzon.",
        },
        {
          prompt: "Which Catalan architect is most closely associated with Barcelona's Sagrada Família?",
          answer: "Antoni Gaudí.",
        },
        {
          prompt: "Which architect designed the glass pyramid entrance at the Louvre?",
          answer: "I. M. Pei.",
        },
        {
          prompt: "Which architect founded the Bauhaus school in 1919?",
          answer: "Walter Gropius.",
        },
      ],
    },
    {
      name: "Materials And Design",
      cards: [
        {
          prompt: "What name is given to sun-dried earthen bricks used in traditional construction?",
          answer: "Adobe.",
        },
        {
          prompt: "What construction material combines concrete with embedded steel bars or mesh?",
          answer: "Reinforced concrete.",
        },
        {
          prompt: "What is a projecting beam or structure supported at only one end called?",
          answer: "A cantilever.",
        },
        {
          prompt: "What term describes a building's principal exterior face?",
          answer: "The façade.",
        },
        {
          prompt: "What is a non-load-bearing exterior wall system, often made of glass and metal, called?",
          answer: "A curtain wall.",
        },
      ],
    },
  ],
};
