import { HeroSection } from './components/HeroSection';
import { NationalSnapshot } from './components/NationalSnapshot';
import { StateReligionGrid } from './components/StateReligionGrid';
import { StateDeepDive } from './components/StateDeepDive';
import { IndustryDistribution } from './components/IndustryDistribution';
import { InsightSection } from './components/InsightSection';
import { ComparisonModule } from './components/ComparisonModule';
import { EndingSection } from './components/EndingSection';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      
      <HeroSection />
      <NationalSnapshot />
      <StateReligionGrid />
      <StateDeepDive />
      <IndustryDistribution />
      <InsightSection />
      <ComparisonModule />
      <EndingSection />
    </div>
  );
}
