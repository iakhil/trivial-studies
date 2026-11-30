import type { JeopardyTopic } from "./jeopardyTopics";

export const mathematicsTopic: JeopardyTopic = {
  title: "Mathematics",
  intro: "Study number properties, geometry, algebra, probability, and the people and ideas behind mathematics.",
  groups: [
    {
      name: "Numbers",
      cards: [
        {
          prompt: "What is the only even prime number?",
          answer: "2.",
        },
        {
          prompt: "What mathematical constant is the ratio of a circle's circumference to its diameter?",
          answer: "Pi (π).",
        },
        {
          prompt: "What is 5 factorial, written 5!?",
          answer: "120, from 5 × 4 × 3 × 2 × 1.",
        },
        {
          prompt: "What is the greatest common divisor of 18 and 24?",
          answer: "6.",
        },
        {
          prompt: "Is the square root of 2 a rational or an irrational number?",
          answer: "An irrational number.",
        },
      ],
    },
    {
      name: "Geometry",
      cards: [
        {
          prompt: "In Euclidean geometry, what is the sum of the interior angles of a triangle?",
          answer: "180 degrees.",
        },
        {
          prompt: "What is the area of a circle with radius r?",
          answer: "πr².",
        },
        {
          prompt: "What is the side opposite the right angle in a right triangle called?",
          answer: "The hypotenuse.",
        },
        {
          prompt: "How many sides does a hexagon have?",
          answer: "Six.",
        },
        {
          prompt: "How many faces does a cube have?",
          answer: "Six.",
        },
      ],
    },
    {
      name: "Algebra",
      cards: [
        {
          prompt: "What is x if 3x + 5 = 32?",
          answer: "9.",
        },
        {
          prompt: "What is the slope of the line y = 3x - 4?",
          answer: "3.",
        },
        {
          prompt: "What is the degree of a quadratic polynomial?",
          answer: "2.",
        },
        {
          prompt: "What are the real solutions of x² = 49?",
          answer: "x = 7 and x = -7.",
        },
        {
          prompt: "What is the base-10 logarithm of 1,000?",
          answer: "3, because 10³ = 1,000.",
        },
      ],
    },
    {
      name: "Statistics And Probability",
      cards: [
        {
          prompt: "What is the arithmetic mean of 2, 4, and 9?",
          answer: "5.",
        },
        {
          prompt: "What is the median of the numbers 1, 3, 8, 10, and 20?",
          answer: "8.",
        },
        {
          prompt: "What is the mode of the numbers 2, 2, 3, 4, and 5?",
          answer: "2.",
        },
        {
          prompt: "What is the probability of rolling a 6 on a fair six-sided die?",
          answer: "1/6.",
        },
        {
          prompt: "What is the probability of getting heads on both of two independent tosses of a fair coin?",
          answer: "1/4.",
        },
      ],
    },
    {
      name: "People And Patterns",
      cards: [
        {
          prompt: "Which ancient Greek mathematician wrote the Elements?",
          answer: "Euclid.",
        },
        {
          prompt: "Which scholar's name is the source of the word algorithm?",
          answer: "Muhammad ibn Musa al-Khwarizmi.",
        },
        {
          prompt: "Which two mathematicians independently developed calculus in the 1600s?",
          answer: "Isaac Newton and Gottfried Wilhelm Leibniz.",
        },
        {
          prompt: "What number follows 1, 1, 2, 3, 5, 8 in the Fibonacci sequence?",
          answer: "13.",
        },
        {
          prompt: "What proof technique assumes a statement is false and then derives a contradiction?",
          answer: "Proof by contradiction.",
        },
      ],
    },
  ],
};
