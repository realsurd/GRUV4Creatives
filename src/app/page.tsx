import React from "react";
import HomeHero from "@/components/home-hero";
import UpcomingEvent from "@/components/upcoming-event/white";
import AboutUs from "@/components/about-us";
import Portfolio from "@/components/portfolio";
import Gallery from "@/components/gallery";

export default function Home() {
  return (
    <div className="font-sans text-white grid grid-cols-1 gap-8 min-h-screen">
      <HomeHero />
      <UpcomingEvent />
      <AboutUs />
      <Portfolio />
      <Gallery />
    </div>
  );
}
