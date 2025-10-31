import Image from "next/image";
import React from "react";

interface HeroProps {
  title: string;
  highlight: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  buttonIcon: string;
  bgImage: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  highlight,
  description,
  buttonText,
  buttonLink,
  buttonIcon,
  bgImage,
}) => {
  return (
    <section>
      <div
        className="relative w-full bg-cover bg-center bg-no-repeat rounded-2xl h-[300px] sm:h-[75vh] lg:h-screen"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-black to-transparent opacity-100"></div>
        <div className="md:w-[90%] px-1 mx-auto h-full flex items-center py-3">
          <div className="z-10 flex flex-col justify-end lg:justify-center md:w-[95%] lg:w-[45%] h-full text-white space-y-2 lg:space-y-4">
            <h1>
              {title} <span className="text-green-300 italic">{highlight}</span>
            </h1>
            <p>{description}</p>
            <div>
              <a href={buttonLink}>
                <button className="bg-[#00A651] flex justify-center items-center text-white px-6 py-2 rounded-full gap-2">
                  {buttonText}
                  <Image
                    src={buttonIcon}
                    alt="button-icon"
                    width={20}
                    height={20}
                  />
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
