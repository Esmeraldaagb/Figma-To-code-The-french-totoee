import React from "react";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { BentoSection } from "./sections/BentoSection/BentoSection";
import { TechnologySection } from "./sections/TechnologySection/TechnologySection";
import { PlugSection } from "./sections/PlugSection/PlugSection";
import { AutonomySection } from "./sections/AutonomySection/AutonomySection";
import { SpotifySection } from "./sections/SpotifySection/SpotifySection";
import { MynthosSection } from "./sections/MynthosSection/MynthosSection";
import { TestimonialsSection } from "./sections/TestimonialsSection/TestimonialsSection";
import { CustomizationSection } from "./sections/CustomizationSection/CustomizationSection";
import { Footer } from "./sections/Footer/Footer";
import { Header } from "./sections/Header/Header";

export const TheFrenchTototte = (): JSX.Element => {
  return (
    <div className="bg-[#f5f1ed] min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <BentoSection />
        <TechnologySection />
        <PlugSection />
        <AutonomySection />
        <SpotifySection />
        <MynthosSection />
        <TestimonialsSection />
        <CustomizationSection />
      </main>
      <Footer />
    </div>
  );
};