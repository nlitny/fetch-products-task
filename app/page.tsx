import React from "react";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TechnologiesSection from "@/components/home/TechnologiesSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HeroSection />
        <FeaturedProducts />
        <TechnologiesSection />
      </main>
    </div>
  );
}
