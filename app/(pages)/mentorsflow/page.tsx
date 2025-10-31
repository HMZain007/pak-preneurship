import React from "react";
import HeroSection from "./components/Herosection";
import MeetOurMentors from "../(Homepage)/components/MeetOurMentors";
const page = () => {
  return (
    <>
      <div className="w-[] mx-auto ">
        <HeroSection />
        <div className="py-8">
          <div className="md:p-6 p-2">
            {" "}
            <h4>
              <em>Explore Mentors!</em>
            </h4>
            <p>Showing 1000+ total mentors right now:</p>
          </div>
          {/* <Explorementors /> */}
          <MeetOurMentors />
        </div>
      </div>
    </>
  );
};

export default page;
