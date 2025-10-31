"use client";
import React, { useState } from "react";
import Hero from "./components/Hero";
import ProgramOverview from "./components/ProgramOverview";
import Image from "next/image";
import CurriculumModules from "./components/CurriculumModules";
import ExpertMentors from "./components/ExpertMentors";
import ExpertSuccessStories from "./components/ExpertSuccessStories";
import FAQ from "../../../components/reusable/FAQ";
type Tab = {
  label: string;
  id: string;
  src: string;
  alt: string;
};

const instructors = [
  {
    url: "/metorsflow",
    id: "zain",
    name: "Zain Sarwar",
    title: "    Sr. Project & Product Manager",
    image: "/mentorsflow/ZainSarwar.JPEG",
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
    image: "/mentorsflow/ZakriaTariq.JPEG",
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
const Page = () => {
  const tabs: Tab[] = [
    {
      label: "Program Overview",
      id: "Program Overview",
      src: "/programdetail/square.svg",
      alt: " Program Overview",
    },
    {
      label: "Curriculum & Modules",
      id: "Curriculum & Modules",
      src: "/icons/curriculum.svg",
      alt: " Curriculum & Modules",
    },
    {
      label: "Our Success Stories",
      id: "Our Success Stories",
      src: "/icons/profile.svg",
      alt: " Our Success Stories",
    },
    {
      label: "Mentorship Profiles",
      id: "Mentorship Profiles",
      src: "/icons/successstrories.svg",
      alt: " Mentorship Profiles",
    },

    {
      label: "FAQ's",
      id: "Frequently Asked Questions",
      src: "/icons/faq.svg",
      alt: " Frequently Asked Questions",
    },
  ];
  const keyPoints = [
    "Provide practical skills in business planning, financing, and market strategies tailored to Pakistan’s unique economic landscape with hands-on-mentorship",
    "Foster an entrepreneurial mindset among Pakistanis, emphasizing creativity, resilience, and adaptability.",
    "Contribute to Pakistan’s economic development by nurturing job creators and innovators.",
    "Build a supportive community of entrepreneurs, mentors, and investors to accelerate startup success.",
  ];
  const [activeTabPro, setActiveTabPro] = useState<string>(
    "Scholarship Overview"
  );
  const handleTabClick = (tab: Tab) => {
    setActiveTabPro(tab.label);
    const section = document.getElementById(tab.id);
    if (section) {
      const yOffset = -100;
      const yPosition =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: yPosition, behavior: "smooth" });
    }
  };
  return (
    <div>
      <Hero
        title="Startup Incubation"
        highlight="Program!"
        description="The Startup Incubation Program at PAKPRENEURSHIP provides hands-on mentorship, resources, and workspace to transform your business idea into a thriving startup. From concept to launch, we guide you every step of the way to ensure success."
        buttonText="Apply Now"
        buttonLink="/apply"
        buttonIcon="/icons/arrow.svg"
        bgImage="/programdetail/bg-hero.png"
      />
      <div className="bg-[#313131] text-white my-6 rounded-xl w-[95%] md:w-[100%] mx-auto">
        <div className=" mx-auto">
          <div className="w-full grid grid-cols-1 md:grid-cols-3  lg:grid-cols-5 gap-1 justify-center lg:justify-evenly items-center py-2 md:py-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                className={`md:border-b border-gray-600 font-medium text-left md:text-center transition px-1 text-[13px] md:py-4 py-1 rounded-md w-full hover:bg-[#A6EDC8] hover:text-[#00A651] xl:text-[16px] ${
                  activeTabPro === tab.label
                    ? "bg-[#A6EDC8] text-[#00A651] border-[#A6EDC8] border-b-0"
                    : "text-"
                }`}
              >
                <div className="flex justify-start items-center md:justify-center gap-2 px-2 md:px-0">
                  <Image
                    src={tab.src}
                    width={300}
                    height={300}
                    alt={tab.src}
                    className="w-5 h-5"
                  />

                  {tab.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <ProgramOverview
        bgImage="/programdetail/programoverview.png"
        title="Program"
        highlight="Overview!"
        description={[
          "Applications for the Inje University 2024 Global Korea Scholarship are now being accepted. International students are welcome to apply for the 2024 Inje University GKS Scholarship. It is a South Korean private university located in Gimhae. The Inje University GKS Scholarship 2024 is offered for Research, Master's, and Doctoral programs. Along with the degree programs, a year of Korean language instruction is included.This GKS 2024 scholarship is offering programs of medicine,engineering, social sciences, and humanities at INJE University of Korea.In collaboration with the National Institute for International Education, this scholarship seeks to develop world leaders (NIIED). The scholarship guarantees a comprehensive educational experience in South Korea's dynamic academic environment, including research funding and health insurance.",
          "As of March 2024, 11,090 students are enrolled. 620 of whom are students from abroad. 345 employees, 937 professors, and 119 teaching assistants. Under the GKS scholarship programs, which is run by the Korean government, 2,200 scholarships to study in Korean universities will be given to foreign students in 2024.",
        ]}
        purposeHeading="Purpose/Objectives"
        aimHeading="The Pakpreneurship program aims to:"
        keyPoints={keyPoints}
        durationTitle="Duration of the Program:"
        duration={[
          "4-to-5-week program designed to ignite entrepreneurial fire with practical, mentor-driven, and workshop-rich experiences.",
        ]}
        highlightsTitle="Key Highlights:"
        highlights={[
          "Experts Mentors: We have best instructors from all over Pakistan to help you achieve your goals.",
          " Real-World Projects: We have achieved the success in all our expertise.",
        ]}
      />
      <CurriculumModules />
      <ExpertMentors
        title="Meet Our Expert"
        emphasizedText="Mentors!"
        description="Meet our expert mentors who bring years of experience and passion to help guide your journey. With diverse backgrounds and a wealth of knowledge, they are dedicated to empowering you to reach your full potential. Get ready to learn, grow, and succeed under their mentorship!"
        instructors={instructors}
      />
      <ExpertSuccessStories />
      <div className="w-full mx-auto py-5" id="Frequently Asked Questions">
        <FAQ
          title="Frequently Asked Questions:"
          description="Find answers to the most common questions about PAKPRENEURSHIP, our programs, and how we can help you turn your entrepreneurial dreams into reality. Whether you're curious about mentorship, resources, or the application process, we’ve got you covered!"
          items={[
            {
              question: "What is PAKPRENEURSHIP?",
              answer:
                "PAKPRENEURSHIP is a learning and incubation center dedicated to empowering aspiring entrepreneurs by providing mentorship, resources, and training to turn innovative ideas into successful businesses.",
            },
            {
              question: "Who can join PakPreneurship Programs?",
              answer:
                "PakPreneurship programs are open to anyone with a spark for starting or growing a business, but the details—like age, experience, or education—vary. For students, early-stage entrepreneurs. Depends on what you're after—student-focused ones might need you in school, while others just want hustle, an idea, or some skin in the game.",
            },
            {
              question: "What kind of Support do you provide?",
              answer:
                "PakPreneurship Incubators offer a range of support to help budding business owners turn ideas into reality and grow their ventures. Whether it’s for students, startups, or seasoned entrepreneurs. Practical skills like business planning, marketing, financial management, and pitching.",
            },
            {
              question: "Can i join if i have already a startup?",
              answer:
                "Yes, you can absolutely join PakPreneurship even if you already have a startup. its not just for beginners dreaming up ideas, but also for founders like you who’ve got something going and want to level it up. Having a startup often makes you a perfect fit—especially for ones aimed at growth, scaling, or refining an existing venture.",
            },
            {
              question: "How do i apply for a program?",
              answer:
                "Fill the Form: https://docs.google.com/forms/d/e/1FAIpQLScIzDapaoHGb1pzMdJOd_Fhxr9Q-gNHeESWFPviyzYK_P4sXg/viewform?usp=header",
            },
            {
              question: "Is there fee to join PakPreneurship?",
              answer: `There's an investment required to participate in the program, we ensure to deliver the full experience and resources.For more information contact us:`,
            },
          ]}
        />{" "}
      </div>
    </div>
  );
};
export default Page;
