"use client";
import Image from "next/image";
import Link from "next/link";
// import React, { useState } from "react";
import React from "react";

const Explorementors = () => {
  // const [isExpanded, setIsExpanded] = useState(false);
  const instructors = [
    {
      url: "/metorsflow",
      id: "zain",
      name: "Zain Sarwar",
      title: "    Sr. Project & Product Manager",
      image: "/mentorsflow/ZainSarwar.png",
      social: {
        facebook: "https://facebook.com/jameswilson",
        instagram: "https://instagram.com/jameswilson",
        linkedin: "https://linkedin.com/in/jameswilson",
      },
    },
    {
      url: "/metorsflow",
      id: "zakria",
      name: "Dr. Zakria Tariq",
      title: "Founder/CEO of Intime Study Advisors.",
      image: "/mentorsflow/ZakriaTariq.png",
      social: {
        facebook: "https://facebook.com/sophiacarter",
        instagram: "https://instagram.com/sophiacarter",
        linkedin: "https://linkedin.com/in/sophiacarter",
      },
    },
    {
      url: "/metorsflow",
      id: "ethan",
      name: "Ethan Martinez",
      title: "Deep Learning Researcher & AI Consultant",
      image: "/landing/emlia.svg",
      social: {
        facebook: "https://facebook.com/ethanmartinez",
        instagram: "https://instagram.com/ethanmartinez",
        linkedin: "https://linkedin.com/in/ethanmartinez",
      },
    },
    {
      url: "/metorsflow",
      id: "james",
      name: "James Wilson",
      title: "Senior Artificial Intelligence Data Science Instructor",
      image: "/landing/james.svg",
      social: {
        facebook: "https://facebook.com/oliviaadams",
        instagram: "https://instagram.com/oliviaadams",
        linkedin: "https://linkedin.com/in/oliviaadams",
      },
    },
  ];
  return (
    <>
      <section>
       

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 xl:gap-4 mb-10">
          {instructors.map((instructor, index) => (
            <div
              key={index}
              className="bg-[#313131] text-white p-2 md:p-4 rounded-2xl shadow-lg"
            >
              <Link href={`/mentorsprofile#${instructor.id}`}>
                <div className="relative rounded-lg overflow-hidden">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    width={300}
                    height={300}
                    className="w-[180px] h-[140px]  md:w-full md:h-[300px] xl:h-[280px] object-cover bg-gradient-to-t from-black to-transparent opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-100">
                    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex justify-center items-center gap-3">
                      <Image
                        src="/icons/fb.svg"
                        alt="fb"
                        width={20}
                        height={20}
                        className="w-5 h-5 xl:w-6 xl:h-6"
                      />
                      <Image
                        src="/icons/insta.svg"
                        alt="insta"
                        width={20}
                        height={20}
                        className="w-6 h-6 xl:w-7 xl:h-7"
                      />
                      <Image
                        src="/icons/linkedin.svg"
                        alt="linkedin"
                        width={20}
                        height={20}
                        className="w-5 h-5 xl:w-6 xl:h-6"
                      />
                    </div>
                  </div>
                </div>

                <h6 className="text-center mt-3 italic">{instructor.name}</h6>
                <p className="text-center text-[10px] md:text-[14px] xl:text-[15px] leading-snug md:leading-normal">
                  {instructor.title}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Explorementors;
