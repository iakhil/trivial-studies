import type { JeopardyTopic } from "./jeopardyTopics";

export const birdsTopic: JeopardyTopic = {
  title: "Birds",
  intro: "Study bird anatomy, familiar species, flightless birds, feeding adaptations, and behavior.",
  groups: [
    {
      name: "Bird Basics",
      cards: [
        {
          prompt: "What branch of zoology is devoted to the study of birds?",
          answer: "Ornithology.",
        },
        {
          prompt: "What body covering is unique to birds among living animals?",
          answer: "Feathers.",
        },
        {
          prompt: "What soft, fluffy feathers trap air close to a bird's body to keep it warm?",
          answer: "Down feathers.",
        },
        {
          prompt: "What muscular part of a bird's stomach grinds food, sometimes with the help of swallowed grit?",
          answer: "The gizzard.",
        },
        {
          prompt: "What is the process of shedding and replacing feathers called?",
          answer: "Molting.",
        },
      ],
    },
    {
      name: "Familiar Birds",
      cards: [
        {
          prompt: "Which North American eagle has a white head and tail as an adult?",
          answer: "The bald eagle.",
        },
        {
          prompt: "What is a male peafowl called?",
          answer: "A peacock.",
        },
        {
          prompt: "Which common North American thrush has an orange breast and often hunts earthworms on lawns?",
          answer: "The American robin.",
        },
        {
          prompt: "Which owl commonly nests in farm buildings and has a distinctive heart-shaped face?",
          answer: "The barn owl.",
        },
        {
          prompt: "Which birds are known for excavating tree trunks with chisel-like bills and drumming on wood?",
          answer: "Woodpeckers.",
        },
      ],
    },
    {
      name: "Flightless Birds",
      cards: [
        {
          prompt: "Which African flightless bird is the largest living bird?",
          answer: "The ostrich.",
        },
        {
          prompt: "Which large, shaggy-feathered flightless bird appears alongside a kangaroo on Australia's coat of arms?",
          answer: "The emu.",
        },
        {
          prompt: "Which flightless birds native to New Zealand have long bills with nostrils near the tips?",
          answer: "Kiwis.",
        },
        {
          prompt: "Which flightless seabirds use flipper-like wings to propel themselves underwater?",
          answer: "Penguins.",
        },
        {
          prompt: "Which extinct flightless bird was native to the island of Mauritius?",
          answer: "The dodo.",
        },
      ],
    },
    {
      name: "Food And Adaptations",
      cards: [
        {
          prompt: "Which tiny birds of the Americas often hover at flowers while drinking nectar?",
          answer: "Hummingbirds.",
        },
        {
          prompt: "What pigments in their diet give flamingos their pink or reddish color?",
          answer: "Carotenoids.",
        },
        {
          prompt: "Which large waterbirds catch fish in a stretchy pouch beneath the bill?",
          answer: "Pelicans.",
        },
        {
          prompt: "What are the sharp, curved claws that birds of prey use to grasp prey called?",
          answer: "Talons.",
        },
        {
          prompt: "Which scavenging birds, including condors, feed primarily on dead animals?",
          answer: "Vultures.",
        },
      ],
    },
    {
      name: "Bird Behavior",
      cards: [
        {
          prompt: "What is the regular seasonal movement of birds between breeding and wintering areas called?",
          answer: "Migration.",
        },
        {
          prompt: "What is the process of keeping eggs at a suitable temperature for embryos to develop called?",
          answer: "Incubation.",
        },
        {
          prompt: "What is the feather-care behavior in which a bird cleans and arranges its feathers with its bill?",
          answer: "Preening.",
        },
        {
          prompt: "What reproductive strategy does the brown-headed cowbird use when it lays eggs in other birds' nests for them to raise?",
          answer: "Brood parasitism.",
        },
        {
          prompt: "What term describes the displays birds use to attract mates, such as dances and elaborate feather displays?",
          answer: "Courtship.",
        },
      ],
    },
  ],
};
