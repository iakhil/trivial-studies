import { useEffect } from 'react'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import { africanHistoryTopic } from './data/africanHistory'
import { architectureTopic } from './data/architecture'
import { foodAndCuisineTopic } from './data/foodAndCuisine'
import { humanAnatomyTopic } from './data/humanAnatomy'
import { inventionsAndInventorsTopic } from './data/inventionsAndInventors'
import { japaneseHistoryTopic } from './data/japaneseHistory'
import { mathematicsTopic } from './data/mathematics'
import { musicTopic } from './data/music'
import { oceansAndMarineLifeTopic } from './data/oceansAndMarineLife'
import { worldReligionsTopic } from './data/worldReligions'
import { americanCivilWarTopic } from './data/americanCivilWar'
import { birdsTopic } from './data/birds'
import { bookerPrizeTriviaTopic } from './data/bookerPrizeTrivia'
import AmericanLiteraturePage from './pages/AmericanLiteraturePage'
import CountryFlagsPage from './pages/CountryFlagsPage'
import CountryCapitalsPage from './pages/CountryCapitalsPage'
import CountryPopulationsPage from './pages/CountryPopulationsPage'
import { computerHistoryTopic } from './data/computerHistory'
import { classicalMusicTopic } from './data/classicalMusic'
import { chineseHistoryTopic } from './data/chineseHistory'
import { disneyCharactersTopic } from './data/disneyCharacters'
import DinosaursPage from './pages/DinosaursPage'
import EnglishLiteraturePage from './pages/EnglishLiteraturePage'
import { frenchLiteratureTopic } from './data/frenchLiterature'
import { frenchRevolutionTopic } from './data/frenchRevolution'
import { fruitsAndVegetablesTopic } from './data/fruitsAndVegetables'
import GeologicTimePage from './pages/GeologicTimePage'
import GeographyPage from './pages/GeographyPage'
import { gpusTopic } from './data/gpus'
import { greekMythologyTopic } from './data/greekMythology'
import { lakesOfTheWorldTopic } from './data/lakesOfTheWorld'
import JeopardyPrepPage from './pages/JeopardyPrepPage'
import JeopardyTriviaPage from './pages/JeopardyTriviaPage'
import { mountainPeaksTopic } from './data/mountainPeaks'
import MountainRangesPage from './pages/MountainRangesPage'
import OperaTriviaPage from './pages/OperaTriviaPage'
import RiversPage from './pages/RiversPage'
import { riversByMajorWorldCitiesTopic } from './data/riversByMajorWorldCities'
import { romanEmperorsTopic } from './data/romanEmperors'
import { saturnVAndOtherRocketsTopic } from './data/saturnVAndOtherRockets'
import { treesAndPlantsTopic } from './data/treesAndPlants'
import ShakespeareTriviaPage from './pages/ShakespeareTriviaPage'
import USHistoryPage from './pages/USHistoryPage'
import USPresidentsPage from './pages/USPresidentsPage'
import USStatesGamePage from './pages/USStatesGamePage'
import TwentiethCenturyLiteraturePage from './pages/TwentiethCenturyLiteraturePage'
import { victorHugoBooksTopic } from './data/victorHugoBooks'
import { weatherAndClimateTopic } from './data/weatherAndClimate'
import { worldBridgesTopic } from './data/worldBridges'
import { worldIslandsTopic } from './data/worldIslands'
import {
  ancientHistoryTopic,
  animalsOfNorthAmericaTopic,
  artHistoryTopic,
  astronomyTopic,
  biologyTopic,
  brazilianGeographyTopic,
  britishMonarchsTopic,
  chemistryTopic,
  europeanHistoryTopic,
  fifaWorldCupTopic,
  filmAndTelevisionTopic,
  moonsOfPlanetsTopic,
  mythologyTopic,
  polishHistoryTopic,
  pulitzerPrizeTriviaTopic,
  romanMythologyTopic,
  scienceGrabBagTopic,
  sportsTriviaTopic,
  twentiethCenturyNovelsTopic,
  twentyTensTvShowsTopic,
  usNationalParksTopic,
  volcanoesTopic,
  wordOriginsTopic,
  worldWarsTopic,
  worldHistoryTopic,
} from './data/jeopardyTopics'
import './App.css'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link to="/" className="site-brand">
          <span className="brand-symbol" aria-hidden="true">✳</span>
          trivial studies<span className="brand-period">.</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Topics</NavLink>
          <NavLink to="/jeopardy-prep">Jeopardy Prep <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/20th-century-literature" element={<TwentiethCenturyLiteraturePage />} />
          <Route path="/20th-century-novels" element={<JeopardyTriviaPage topic={twentiethCenturyNovelsTopic} />} />
          <Route path="/2010s-tv-shows" element={<JeopardyTriviaPage topic={twentyTensTvShowsTopic} />} />
          <Route path="/american-civil-war" element={<JeopardyTriviaPage topic={americanCivilWarTopic} />} />
          <Route path="/african-history" element={<JeopardyTriviaPage topic={africanHistoryTopic} />} />
          <Route path="/american-literature" element={<AmericanLiteraturePage />} />
          <Route path="/ancient-history" element={<JeopardyTriviaPage topic={ancientHistoryTopic} />} />
          <Route path="/animals-of-north-america" element={<JeopardyTriviaPage topic={animalsOfNorthAmericaTopic} />} />
          <Route path="/art-history" element={<JeopardyTriviaPage topic={artHistoryTopic} />} />
          <Route path="/architecture" element={<JeopardyTriviaPage topic={architectureTopic} />} />
          <Route path="/astronomy" element={<JeopardyTriviaPage topic={astronomyTopic} />} />
          <Route path="/biology" element={<JeopardyTriviaPage topic={biologyTopic} />} />
          <Route path="/birds" element={<JeopardyTriviaPage topic={birdsTopic} />} />
          <Route path="/booker-prize-trivia" element={<JeopardyTriviaPage topic={bookerPrizeTriviaTopic} />} />
          <Route path="/brazilian-geography" element={<JeopardyTriviaPage topic={brazilianGeographyTopic} />} />
          <Route path="/kings-and-queens-of-britain" element={<JeopardyTriviaPage topic={britishMonarchsTopic} />} />
          <Route path="/chemistry" element={<JeopardyTriviaPage topic={chemistryTopic} />} />
          <Route path="/chinese-history" element={<JeopardyTriviaPage topic={chineseHistoryTopic} />} />
          <Route path="/classical-music" element={<JeopardyTriviaPage topic={classicalMusicTopic} />} />
          <Route path="/computer-history" element={<JeopardyTriviaPage topic={computerHistoryTopic} />} />
          <Route path="/country-flags" element={<CountryFlagsPage />} />
          <Route path="/country-capitals" element={<CountryCapitalsPage />} />
          <Route path="/country-populations" element={<CountryPopulationsPage />} />
          <Route path="/dinosaurs" element={<DinosaursPage />} />
          <Route path="/disney-characters" element={<JeopardyTriviaPage topic={disneyCharactersTopic} />} />
          <Route path="/english-literature" element={<EnglishLiteraturePage />} />
          <Route path="/european-history" element={<JeopardyTriviaPage topic={europeanHistoryTopic} />} />
          <Route path="/fifa-world-cup" element={<JeopardyTriviaPage topic={fifaWorldCupTopic} />} />
          <Route path="/film-and-television" element={<JeopardyTriviaPage topic={filmAndTelevisionTopic} />} />
          <Route path="/fruits-and-vegetables" element={<JeopardyTriviaPage topic={fruitsAndVegetablesTopic} />} />
          <Route path="/french-literature" element={<JeopardyTriviaPage topic={frenchLiteratureTopic} />} />
          <Route path="/french-revolution" element={<JeopardyTriviaPage topic={frenchRevolutionTopic} />} />
          <Route path="/food-and-cuisine" element={<JeopardyTriviaPage topic={foodAndCuisineTopic} />} />
          <Route path="/geologic-time" element={<GeologicTimePage />} />
          <Route path="/gpus" element={<JeopardyTriviaPage topic={gpusTopic} />} />
          <Route path="/greek-mythology" element={<JeopardyTriviaPage topic={greekMythologyTopic} />} />
          <Route path="/human-anatomy" element={<JeopardyTriviaPage topic={humanAnatomyTopic} />} />
          <Route path="/inventions-and-inventors" element={<JeopardyTriviaPage topic={inventionsAndInventorsTopic} />} />
          <Route path="/japanese-history" element={<JeopardyTriviaPage topic={japaneseHistoryTopic} />} />
          <Route path="/lakes-of-the-world" element={<JeopardyTriviaPage topic={lakesOfTheWorldTopic} />} />
          <Route path="/mountain-peaks" element={<JeopardyTriviaPage topic={mountainPeaksTopic} />} />
          <Route path="/mathematics" element={<JeopardyTriviaPage topic={mathematicsTopic} />} />
          <Route path="/mountain-ranges" element={<MountainRangesPage />} />
          <Route path="/geography" element={<GeographyPage />} />
          <Route path="/jeopardy-prep" element={<JeopardyPrepPage />} />
          <Route path="/moons-of-planets" element={<JeopardyTriviaPage topic={moonsOfPlanetsTopic} />} />
          <Route path="/mythology" element={<JeopardyTriviaPage topic={mythologyTopic} />} />
          <Route path="/music" element={<JeopardyTriviaPage topic={musicTopic} />} />
          <Route path="/oceans-and-marine-life" element={<JeopardyTriviaPage topic={oceansAndMarineLifeTopic} />} />
          <Route path="/opera-trivia" element={<OperaTriviaPage />} />
          <Route path="/polish-history" element={<JeopardyTriviaPage topic={polishHistoryTopic} />} />
          <Route path="/pulitzer-prize-trivia" element={<JeopardyTriviaPage topic={pulitzerPrizeTriviaTopic} />} />
          <Route path="/rivers" element={<RiversPage />} />
          <Route path="/rivers-by-major-world-cities" element={<JeopardyTriviaPage topic={riversByMajorWorldCitiesTopic} />} />
          <Route path="/roman-emperors" element={<JeopardyTriviaPage topic={romanEmperorsTopic} />} />
          <Route path="/roman-mythology" element={<JeopardyTriviaPage topic={romanMythologyTopic} />} />
          <Route path="/saturn-v-and-other-rockets" element={<JeopardyTriviaPage topic={saturnVAndOtherRocketsTopic} />} />
          <Route path="/science-grab-bag" element={<JeopardyTriviaPage topic={scienceGrabBagTopic} />} />
          <Route path="/shakespeare-trivia" element={<ShakespeareTriviaPage />} />
          <Route path="/sports-trivia" element={<JeopardyTriviaPage topic={sportsTriviaTopic} />} />
          <Route path="/trees-and-plants" element={<JeopardyTriviaPage topic={treesAndPlantsTopic} />} />
          <Route path="/us-history" element={<USHistoryPage />} />
          <Route path="/us-national-parks" element={<JeopardyTriviaPage topic={usNationalParksTopic} />} />
          <Route path="/us-presidents" element={<USPresidentsPage />} />
          <Route path="/us-states-game" element={<USStatesGamePage />} />
          <Route path="/victor-hugo-books" element={<JeopardyTriviaPage topic={victorHugoBooksTopic} />} />
          <Route path="/volcanoes" element={<JeopardyTriviaPage topic={volcanoesTopic} />} />
          <Route path="/weather-and-climate" element={<JeopardyTriviaPage topic={weatherAndClimateTopic} />} />
          <Route path="/word-origins" element={<JeopardyTriviaPage topic={wordOriginsTopic} />} />
          <Route path="/world-wars" element={<JeopardyTriviaPage topic={worldWarsTopic} />} />
          <Route path="/world-bridges" element={<JeopardyTriviaPage topic={worldBridgesTopic} />} />
          <Route path="/world-history" element={<JeopardyTriviaPage topic={worldHistoryTopic} />} />
          <Route path="/world-islands" element={<JeopardyTriviaPage topic={worldIslandsTopic} />} />
          <Route path="/world-religions" element={<JeopardyTriviaPage topic={worldReligionsTopic} />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link to="/">trivial studies.</Link>
        <span>A little learning looks good on you.</span>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
