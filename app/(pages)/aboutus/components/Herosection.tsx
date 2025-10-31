// import Image from "next/image";
import React from "react";

const Herosection = () => {
  return (
    <>
      <section>
        <div
          className="relative w-full bg-cover bg-center bg-no-repeat rounded-3xl h-[250px] md:h-[400px] lg:h-[400px] flex flex-col justify-end lg:justify-center items-center text-white before:absolute before:inset-0 before:bg-black/60"
          style={{
            backgroundImage: "url('/aboutus/aboutus-bg.png')",
          }}
        >
          <div className="z-10 text-center p-5 md:py-10">
            <div className="md:w-[60%] mx-auto">
              <h1>
                Empowering the Future of Learning in
                <span className="text-green-300">
                  <em> Pakistan!</em>
                </span>
              </h1>
              <div className="md:w-[60%] flex flex-col items-center justify-center mx-auto py-3">
                <p>
                  A Platform Built To Bridge The Gap Between Education And
                  Industry.
                </p>
              </div>
            </div>
          </div>{" "}
        </div>
      </section>
    </>
  );
};

export default Herosection;
