import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  return (
    <>
      <section>
        <div
          className="relative w-full bg-cover bg-center bg-no-repeat rounded-3xl h-[250px] lg:h-[400px] flex flex-col justify-end lg:justify-center items-center text-white before:absolute before:inset-0 before:bg-black/60"
          style={{
            backgroundImage: "url('/mentorsflow/bg.png')",
          }}
        >
          <div className="z-10 text-center py-5 md:py-10">
            <h1>
              Meet Our <span className="text-[#A6EDC8] italic">Mentors!</span>
            </h1>
            <div className="w-[65%] flex flex-col items-center justify-center mx-auto space-y-4">
              <p>Industry Experts Ready To Guide Your Success.</p>
              <Link href="/applynow" className="">
                {" "}
                <button className=" bg-green-600 flex justify-center items-center text-white px-3 md:px-4 py-2 rounded-full">
                  Become a Mentor{" "}
                  <Image
                    src="/icons/arrow.svg"
                    alt="arrowRight"
                    width={20}
                    height={20}
                  />
                </button>
              </Link>
            </div>
            <div className="w-full"> </div>
          </div>{" "}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
