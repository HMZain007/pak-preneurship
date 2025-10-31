import React from "react";
import HeroSection from "./components/HeroSection";
import WatchProcess from "./components/WatchProcess";
import ReviewSection from "./components/ReviewSection";
import HowItWorks from "../(Homepage)/components/HowItWorks";

const page = () => {
  return (
    <>
      <div>
        <HeroSection />
        {/* <HowItWorksSection /> */}
        <HowItWorks />
        <WatchProcess />
        <ReviewSection />
      </div>
    </>
  );
};

export default page;
