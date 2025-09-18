import DiscoverSection from "@/components/DiscoverSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { NewsEvents } from "@/components/NewsEvents";
// import { QuickLinks } from "@/components/QuickLinks";
import SchoolSections from "@/components/SchoolSections";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <IntroSection />
        {/* <QuickLinks /> */}
        <FacilitiesSection />
        <SchoolSections />
        <DiscoverSection />
        <NewsEvents />
      </main>
      <Footer />
    </div>
  );
}
