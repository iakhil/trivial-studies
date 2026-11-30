export const topicCategories = [
  "All topics",
  "History",
  "Geography",
  "Science & Nature",
  "Arts & Literature",
  "Culture & Play",
] as const;

export type TopicCategory = Exclude<
  (typeof topicCategories)[number],
  "All topics"
>;

export interface StudyTopic {
  title: string;
  emoji: string;
  to: string;
  category: TopicCategory;
}

export const studyTopics: StudyTopic[] = [
  {
    title: "20th Century Literature",
    emoji: "📕",
    to: "/20th-century-literature",
    category: "Arts & Literature",
  },
  {
    title: "20th Century Novels",
    emoji: "📘",
    to: "/20th-century-novels",
    category: "Arts & Literature",
  },
  {
    title: "2010s TV Shows",
    emoji: "📺",
    to: "/2010s-tv-shows",
    category: "Culture & Play",
  },
  {
    title: "English Literature",
    emoji: "📖",
    to: "/english-literature",
    category: "Arts & Literature",
  },
  {
    title: "American Civil War",
    emoji: "⚔️",
    to: "/american-civil-war",
    category: "History",
  },
  {
    title: "American Literature",
    emoji: "📚",
    to: "/american-literature",
    category: "Arts & Literature",
  },
  {
    title: "Ancient History",
    emoji: "🏛️",
    to: "/ancient-history",
    category: "History",
  },
  {
    title: "Animals of North America",
    emoji: "🦬",
    to: "/animals-of-north-america",
    category: "Science & Nature",
  },
  {
    title: "Art History",
    emoji: "🖼️",
    to: "/art-history",
    category: "Arts & Literature",
  },
  {
    title: "Astronomy",
    emoji: "🔭",
    to: "/astronomy",
    category: "Science & Nature",
  },
  {
    title: "Biology",
    emoji: "🧬",
    to: "/biology",
    category: "Science & Nature",
  },
  { title: "Birds", emoji: "🐦", to: "/birds", category: "Science & Nature" },
  {
    title: "Brazilian Geography",
    emoji: "🇧🇷",
    to: "/brazilian-geography",
    category: "Geography",
  },
  {
    title: "Kings and Queens of Britain",
    emoji: "👑",
    to: "/kings-and-queens-of-britain",
    category: "History",
  },
  {
    title: "Chemistry",
    emoji: "⚗️",
    to: "/chemistry",
    category: "Science & Nature",
  },
  {
    title: "Computer History",
    emoji: "💻",
    to: "/computer-history",
    category: "Science & Nature",
  },
  {
    title: "Country Flags",
    emoji: "🌍",
    to: "/country-flags",
    category: "Geography",
  },
  {
    title: "Countries & Capitals",
    emoji: "🏛️",
    to: "/country-capitals",
    category: "Geography",
  },
  {
    title: "Countries & Populations",
    emoji: "📊",
    to: "/country-populations",
    category: "Geography",
  },
  {
    title: "Dinosaurs",
    emoji: "🦖",
    to: "/dinosaurs",
    category: "Science & Nature",
  },
  {
    title: "Disney Characters",
    emoji: "🏰",
    to: "/disney-characters",
    category: "Culture & Play",
  },
  {
    title: "European History",
    emoji: "🏰",
    to: "/european-history",
    category: "History",
  },
  {
    title: "FIFA World Cup",
    emoji: "⚽",
    to: "/fifa-world-cup",
    category: "Culture & Play",
  },
  {
    title: "Film And Television",
    emoji: "🎬",
    to: "/film-and-television",
    category: "Culture & Play",
  },
  {
    title: "Fruits and Vegetables",
    emoji: "🥕",
    to: "/fruits-and-vegetables",
    category: "Science & Nature",
  },
  {
    title: "Geologic Time",
    emoji: "🪨",
    to: "/geologic-time",
    category: "Science & Nature",
  },
  {
    title: "Mountain Peaks",
    emoji: "⛰️",
    to: "/mountain-peaks",
    category: "Geography",
  },
  {
    title: "World's Mountain Ranges",
    emoji: "🏔️",
    to: "/mountain-ranges",
    category: "Geography",
  },
  { title: "Geography", emoji: "🧭", to: "/geography", category: "Geography" },
  {
    title: "GPUs",
    emoji: "🖥️",
    to: "/gpus",
    category: "Science & Nature",
  },
  {
    title: "Greek Mythology",
    emoji: "⚡",
    to: "/greek-mythology",
    category: "Culture & Play",
  },
  {
    title: "Lakes of the World",
    emoji: "💧",
    to: "/lakes-of-the-world",
    category: "Geography",
  },
  {
    title: "Moons of Planets",
    emoji: "🌙",
    to: "/moons-of-planets",
    category: "Science & Nature",
  },
  {
    title: "Mythology",
    emoji: "⚡",
    to: "/mythology",
    category: "Culture & Play",
  },
  {
    title: "Opera Trivia",
    emoji: "🎭",
    to: "/opera-trivia",
    category: "Arts & Literature",
  },
  {
    title: "Polish History",
    emoji: "🇵🇱",
    to: "/polish-history",
    category: "History",
  },
  {
    title: "Pulitzer Prize Trivia",
    emoji: "🏆",
    to: "/pulitzer-prize-trivia",
    category: "Arts & Literature",
  },
  {
    title: "World Rivers by Country",
    emoji: "🌊",
    to: "/rivers",
    category: "Geography",
  },
  {
    title: "Rivers by Major World Cities",
    emoji: "🏙️",
    to: "/rivers-by-major-world-cities",
    category: "Geography",
  },
  {
    title: "Roman Emperors",
    emoji: "🏛️",
    to: "/roman-emperors",
    category: "History",
  },
  {
    title: "Roman Mythology",
    emoji: "🏺",
    to: "/roman-mythology",
    category: "Culture & Play",
  },
  {
    title: "Saturn V and Other Rockets",
    emoji: "🚀",
    to: "/saturn-v-and-other-rockets",
    category: "Science & Nature",
  },
  {
    title: "Science Grab Bag",
    emoji: "🔬",
    to: "/science-grab-bag",
    category: "Science & Nature",
  },
  {
    title: "Shakespeare Trivia",
    emoji: "🪶",
    to: "/shakespeare-trivia",
    category: "Arts & Literature",
  },
  {
    title: "Sports Trivia",
    emoji: "🏅",
    to: "/sports-trivia",
    category: "Culture & Play",
  },
  { title: "US History", emoji: "📜", to: "/us-history", category: "History" },
  {
    title: "US National Parks",
    emoji: "🏞️",
    to: "/us-national-parks",
    category: "Geography",
  },
  {
    title: "US Presidents",
    emoji: "🇺🇸",
    to: "/us-presidents",
    category: "History",
  },
  {
    title: "US States Map Game",
    emoji: "🗺️",
    to: "/us-states-game",
    category: "Geography",
  },
  {
    title: "Victor Hugo Books",
    emoji: "📗",
    to: "/victor-hugo-books",
    category: "Arts & Literature",
  },
  { title: "Volcanoes", emoji: "🌋", to: "/volcanoes", category: "Geography" },
  {
    title: "Word Origins & Language",
    emoji: "🔤",
    to: "/word-origins",
    category: "Arts & Literature",
  },
  {
    title: "World Bridges",
    emoji: "🌉",
    to: "/world-bridges",
    category: "Geography",
  },
  { title: "World Wars", emoji: "🎖️", to: "/world-wars", category: "History" },
  {
    title: "World History",
    emoji: "🏺",
    to: "/world-history",
    category: "History",
  },
  {
    title: "World Islands",
    emoji: "🏝️",
    to: "/world-islands",
    category: "Geography",
  },
];
