import React from "react";
import Herosection from "./(Homepage)/components/Herosection";
import FeaturedPrograms from "./(Homepage)/components/FeaturedPrograms";
import HowItWorks from "./(Homepage)/components/HowItWorks";
import MeetOurMentors from "./(Homepage)/components/MeetOurMentors";
import SuccessStories from "./(Homepage)/components/SuccessStories";
import WhatWeOffer from "./(Homepage)/components/WhatWeOffer";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <Herosection />
      <FeaturedPrograms />
      <HowItWorks />
      <WhatWeOffer />

      <div>
        <div className="lg:w-3/5 text-center mx-auto py-5 md:py-0 ">
          <h2>
            Meet Our <span className="text-green-300 italic">Mentors!</span>
          </h2>
          <p className="pb-5">
            Connect with industry experts and seasoned entrepreneurs at{" "}
            <em className="font-semibold">PAKPRENEURSHIP</em>, guiding you with
            insights, experience, and support to turn your vision into reality.
          </p>
        </div>
        <div className="my-5">
          <MeetOurMentors />
        </div>
        <div className="flex justify-center mt-5">
          <Link href="/mentorsflow">
            {" "}
            <button className="bg-[#313131] flex items-center text-white px-6 py-3 rounded-full">
              Meet all Mentors{" "}
              <Image
                src="/icons/arrow.svg"
                alt="arrowRight"
                width={20}
                height={20}
                className="ml-2"
              />
            </button>
          </Link>
        </div>
      </div>
      <SuccessStories />
    </div>
  );
};

export default page;
