import './App.css';
import Header from './Header';
import HeroSection from './HeroSection';
import LifestyleSection from './LifestyleSection';
import ExploreRiverdaleGrand from './ExploreRiverdaleGrand';
import FloorPlans from './FloorPlans';
import EMICalculator from './EMICalculator';
import LocationSection from './LocationSection';
import FAQsSection from './FAQsSection';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <LifestyleSection />
      <ExploreRiverdaleGrand />
      <FloorPlans />
      <EMICalculator />
      <LocationSection />
      <FAQsSection />
      <Footer />
    </div>
  );
}

export default App;
