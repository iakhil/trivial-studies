import type { JeopardyTopic } from "./jeopardyTopics";

export const foodAndCuisineTopic: JeopardyTopic = {
  title: "Food & Cuisine",
  intro: "Study regional dishes, pantry ingredients, cooking techniques, baking, and familiar food terminology.",
  groups: [
    {
      name: "Dishes Around The World",
      cards: [
        {
          prompt: "Which Spanish rice dish takes its name from the wide, shallow pan in which it is cooked?",
          answer: "Paella.",
        },
        {
          prompt: "Which Vietnamese soup typically combines broth, rice noodles, herbs, and meat?",
          answer: "Pho.",
        },
        {
          prompt: "Which Korean dish consists of rice topped with vegetables and other ingredients, mixed before eating?",
          answer: "Bibimbap.",
        },
        {
          prompt: "Which Ethiopian and Eritrean sourdough flatbread traditionally made with teff is used to scoop up stews?",
          answer: "Injera.",
        },
        {
          prompt: "Which Peruvian dish features raw fish marinated in citrus juice?",
          answer: "Ceviche.",
        },
      ],
    },
    {
      name: "Pantry Ingredients",
      cards: [
        {
          prompt: "Tahini is a paste made from which seeds?",
          answer: "Sesame seeds.",
        },
        {
          prompt: "Which spice consists of the dried stigmas of a crocus flower?",
          answer: "Saffron.",
        },
        {
          prompt: "What Japanese fermented paste is commonly made from soybeans, salt, and koji?",
          answer: "Miso.",
        },
        {
          prompt: "Which bean is the source of chocolate?",
          answer: "The cacao bean, also called the cocoa bean.",
        },
        {
          prompt: "Which sour paste used in many South and Southeast Asian dishes comes from the pulp inside brown pods?",
          answer: "Tamarind paste.",
        },
      ],
    },
    {
      name: "Cooking Techniques",
      cards: [
        {
          prompt: "What cooking technique briefly boils food, often followed by cooling it in ice water?",
          answer: "Blanching.",
        },
        {
          prompt: "What technique cooks food slowly in a covered pot with a small amount of liquid, often after browning it?",
          answer: "Braising.",
        },
        {
          prompt: "What technique cooks food quickly in a small amount of hot fat?",
          answer: "Sautéing.",
        },
        {
          prompt: "What is the process of adding liquid to a pan to loosen its browned cooking residue?",
          answer: "Deglazing.",
        },
        {
          prompt: "What cooking technique thickens and concentrates a liquid by simmering away some of its water?",
          answer: "Reduction, or reducing.",
        },
      ],
    },
    {
      name: "Baking And Desserts",
      cards: [
        {
          prompt: "What microorganism produces carbon dioxide that helps ordinary bread dough rise during fermentation?",
          answer: "Yeast.",
        },
        {
          prompt: "What chocolate mixture is traditionally made by combining chocolate with cream?",
          answer: "Ganache.",
        },
        {
          prompt: "What dessert mixture is made by whipping egg whites with sugar?",
          answer: "Meringue.",
        },
        {
          prompt: "What French pastry dough is used to make profiteroles and éclairs?",
          answer: "Choux pastry.",
        },
        {
          prompt: "What baking technique repeatedly folds butter into dough to create many thin layers?",
          answer: "Lamination.",
        },
      ],
    },
    {
      name: "Pasta, Cheese, And Sauces",
      cards: [
        {
          prompt: "What Italian term describes pasta cooked so it remains firm to the bite?",
          answer: "Al dente.",
        },
        {
          prompt: "Which filled pasta commonly takes the form of small square pillows?",
          answer: "Ravioli.",
        },
        {
          prompt: "Which Greek brined cheese is traditionally made from sheep's milk or a mixture of sheep's and goat's milk?",
          answer: "Feta.",
        },
        {
          prompt: "What cooked mixture of flour and fat is used to thicken sauces such as béchamel?",
          answer: "A roux.",
        },
        {
          prompt: "Which herb is the main green ingredient in traditional pesto alla genovese?",
          answer: "Basil.",
        },
      ],
    },
  ],
};
