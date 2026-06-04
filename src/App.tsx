import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

import {
  ObservableUniverse,
  BigBangSection,
  DarkMatterSection,
  DarkEnergySection,
  CosmicWebSection,
} from './components/sections/UniverseSections';

import {
  MilkyWaySection,
  SunSection,
  InnerPlanetsSection,
  OuterPlanetsSection,
  MoonsSection,
} from './components/sections/SolarSections';

import {
  StarLifeCycleSection,
  BlackHoleSection,
  NebulaeSection,
  GalaxiesSection,
  ExoplanetsSection,
} from './components/sections/StarsSections';

import {
  SpaceAgeSection,
  ApolloSection,
  TelescopesSection,
  MarsSection,
  ISSSection,
} from './components/sections/ExplorationSections';

import {
  AstrobiologySection,
  SETISection,
  SpaceTechSection,
  CommercialSpaceSection,
  FutureSpaceSection,
  SpaceWeatherSection,
  CosmicMysteriesSection,
} from './components/sections/FutureSections';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020818] text-white overflow-x-hidden">
      {/* Fixed starfield background */}
      <div className="starfield" aria-hidden="true" />

      <Navbar />
      <Hero />

      {/* Universe */}
      <ObservableUniverse />
      <BigBangSection />
      <DarkMatterSection />
      <DarkEnergySection />
      <CosmicWebSection />

      {/* Solar System */}
      <MilkyWaySection />
      <SunSection />
      <InnerPlanetsSection />
      <OuterPlanetsSection />
      <MoonsSection />

      {/* Stars, Black Holes, Galaxies */}
      <StarLifeCycleSection />
      <BlackHoleSection />
      <NebulaeSection />
      <GalaxiesSection />
      <ExoplanetsSection />

      {/* Space Exploration */}
      <SpaceAgeSection />
      <ApolloSection />
      <TelescopesSection />
      <MarsSection />
      <ISSSection />

      {/* Future & Mysteries */}
      <AstrobiologySection />
      <SETISection />
      <SpaceTechSection />
      <CommercialSpaceSection />
      <FutureSpaceSection />
      <SpaceWeatherSection />
      <CosmicMysteriesSection />

      <Footer />
    </div>
  );
}
