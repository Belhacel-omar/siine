import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { SubjectsSection } from "./components/SubjectsSection";
import { TeachersSection } from "./components/TeachersSection";
import { ContentSection } from "./components/ContentSection";
import { WhyChooseSection } from "./components/WhyChooseSection";
import { PricingSection } from "./components/PricingSection";
import { AppSection } from "./components/AppSection";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Cairo', 'Arial', sans-serif" }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SubjectsSection />
        <TeachersSection />
        <ContentSection />
        <WhyChooseSection />
        <PricingSection />
        <AppSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
