import React from "react";
import Image from "next/image";

const WhatWeOffer = () => {
  return (
    <div className="md:w-[98%] mx-auto mb-12">
      <div className="lg:w-3/5 text-center mx-auto">
        <div>
          <h3 className="md:pb-4 pb-2">
            What we <em className="text-green-300">Offer!</em>
          </h3>
          <p>
            We provide mentorship, training, resources, and funding
            opportunities to empower entrepreneurs at every stage of their
            journey, turning ideas into successful ventures. Guides you
            step-by-step with mentorship, resources, and support to turn your
            vision into a thriving business.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 flex flex-col xl:flex-row gap-4">
        {/* Left Section - Image with Overlay */}
        <div className="relative w-full h-[250px] md:h-[400px] xl:w-1/2 items-stretch flex">
          <Image
            src="/landing/girl.svg"
            alt="Mentorship Program"
            width={200}
            height={200}
            className="rounded-3xl shadow-lg w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute bottom-0 md:bottom-6 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-md py-3 px-4 md:py-4 rounded-2xl text-white w-full md:w-[95%]">
            <p className="text-[10px]  md:text-sm">
              At{" "}
              <strong>
                <em>PAKPRENEURSHIP</em>
              </strong>
              , we provide a wide range of support and services for young
              entrepreneurs aged 10-19 years to help bring their business ideas
              to life without worrying about costs. A rigorous selection process
              ensures that the students with best ideas from across the country
              enter our incubation and mentorship programs.
              <br />
              These students are guided every step of the way, whether they are
              starting from scratch, developing a prototype, or scaling their
              business.
            </p>
          </div>
        </div>

        {/* Right Section - Scrollable Grid */}
        <div
          className="w-full xl:w-1/2 bg-[#313131] rounded-3xl  h-[250px] md:h-[400px] overflow-y-auto md:p-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 md:gap-2">
            {[
              {
                title: "Networking Opportunities",
                desc: "Connect with other like-minded students, experts and industry professionals.",
                img: "/icons/network.svg",
              },
              {
                title: "Mentorship",
                desc: "Get support from experienced mentors to guide you through the process.",
                img: "/icons/education.svg",
              },
              {
                title: "Funding",
                desc: "We offer grants on a case-by-case basis for financial support.",
                img: "/icons/dollar.svg",
              },
              {
                title: "Prototype Development",
                desc: "Guidance and resources for testing and application building.",
                img: "/icons/code.svg",
              },
              {
                title: "Collaborative Workspace",
                desc: "Shared workspaces with high-speed internet can be arranged.",
                img: "/icons/filters.svg",
              },
              {
                title: "Business Development",
                desc: "Access resources, training, advice, and guidance to grow your business.",
                img: "/icons/suitcase.svg",
              },
              {
                title: "Legal Assistance",
                desc: "Guidance on business registration, patents, and legal documentation.",
                img: "/icons/hamer.svg",
                type: "business",
              },
              {
                title: "Market Research",
                desc: "Tools and insights to analyze your target audience and competitors.",
                img: "/icons/searchs.svg",
                type: "business",
              },
              {
                title: "Networking Opportunities",
                desc: "Connect with other like-minded students, experts and industry professionals.",
                img: "/icons/network.svg",
              },
            ].map((item, index) => (
              <div key={index} className="p-4 flex flex-col gap-2">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={100}
                  height={100}
                  className="w-[40px] h-[40px] text-white"
                />
                <div>
                  <p className="text-white font-medium text-[15px]">
                    {item.title}
                  </p>
                  <p className="text-gray-300 md:text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;
