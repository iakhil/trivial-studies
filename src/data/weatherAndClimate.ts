import type { JeopardyTopic } from "./jeopardyTopics";

export const weatherAndClimateTopic: JeopardyTopic = {
  title: "Weather & Climate",
  intro: "Study the atmosphere, clouds, weather instruments, storms, and the patterns that shape Earth's climate.",
  groups: [
    {
      name: "The Atmosphere",
      cards: [
        {
          prompt: "In which lowest layer of Earth's atmosphere does most weather occur?",
          answer: "The troposphere.",
        },
        {
          prompt: "Which gas makes up about 78 percent of Earth's dry atmosphere?",
          answer: "Nitrogen.",
        },
        {
          prompt: "What force per unit area is produced by the weight of the air above a location?",
          answer: "Atmospheric pressure.",
        },
        {
          prompt: "What term describes the amount of water vapor in the air?",
          answer: "Humidity.",
        },
        {
          prompt: "What is the temperature at which air becomes saturated with water vapor when cooled at constant pressure?",
          answer: "The dew point.",
        },
      ],
    },
    {
      name: "Clouds And Water",
      cards: [
        {
          prompt: "What phase change turns water vapor into liquid droplets as clouds form?",
          answer: "Condensation.",
        },
        {
          prompt: "Which high, wispy clouds are made mainly of ice crystals?",
          answer: "Cirrus clouds.",
        },
        {
          prompt: "Which towering cloud type produces thunderstorms?",
          answer: "Cumulonimbus.",
        },
        {
          prompt: "What name describes a cloud of tiny water droplets suspended near the ground that reduces visibility?",
          answer: "Fog.",
        },
        {
          prompt: "What kind of precipitation consists of balls or lumps of ice grown inside strong thunderstorm updrafts?",
          answer: "Hail.",
        },
      ],
    },
    {
      name: "Reading The Weather",
      cards: [
        {
          prompt: "Which instrument measures atmospheric pressure?",
          answer: "A barometer.",
        },
        {
          prompt: "Which instrument measures wind speed?",
          answer: "An anemometer.",
        },
        {
          prompt: "What instrument indicates the direction from which the wind is blowing?",
          answer: "A wind vane, or weather vane.",
        },
        {
          prompt: "What are lines joining points of equal atmospheric pressure on a weather map called?",
          answer: "Isobars.",
        },
        {
          prompt: "Which radar technique uses frequency shifts in returned signals to measure motion toward or away from the radar?",
          answer: "Doppler radar.",
        },
      ],
    },
    {
      name: "Storms And Winds",
      cards: [
        {
          prompt: "What boundary forms when a colder air mass advances into a warmer air mass?",
          answer: "A cold front.",
        },
        {
          prompt: "What force, caused by Earth's rotation, deflects moving air to the right in the Northern Hemisphere?",
          answer: "The Coriolis force.",
        },
        {
          prompt: "What name is given to the relatively calm central region of a mature hurricane?",
          answer: "The eye.",
        },
        {
          prompt: "What is a violently rotating column of air extending from a thunderstorm to the ground called?",
          answer: "A tornado.",
        },
        {
          prompt: "What causes the sound of thunder after a lightning flash?",
          answer: "The rapid expansion of air heated by lightning.",
        },
      ],
    },
    {
      name: "Climate Patterns",
      cards: [
        {
          prompt: "What term describes long-term patterns of weather, including averages and variability?",
          answer: "Climate.",
        },
        {
          prompt: "What seasonal shift in wind patterns often brings a pronounced wet season to South Asia?",
          answer: "A monsoon.",
        },
        {
          prompt: "What climate pattern features unusually warm surface waters in the central and eastern equatorial Pacific?",
          answer: "El Nino.",
        },
        {
          prompt: "What natural process warms Earth's surface and lower atmosphere as gases absorb and emit infrared radiation?",
          answer: "The greenhouse effect.",
        },
        {
          prompt: "What term describes the relatively dry area on the leeward side of a mountain range?",
          answer: "A rain shadow.",
        },
      ],
    },
  ],
};
