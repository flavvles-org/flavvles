import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhatIsFlavvles } from "@/components/sections/WhatIsFlavvles";
import { AIPowered } from "@/components/sections/AIPowered";
import { FeaturesCompanies } from "@/components/sections/FeaturesCompanies";
import { FeaturesHackers } from "@/components/sections/FeaturesHackers";
import { Community } from "@/components/sections/Community";
import { FAQ } from "@/components/sections/FAQ";
import { WaitlistSection } from "@/components/sections/WaitlistSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhatIsFlavvles />
        <AIPowered />
        <FeaturesCompanies />
        <FeaturesHackers />
        <Community />
        <FAQ />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  );
}
