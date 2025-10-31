"use client";
import React, { useState } from "react";

import { IoIosArrowDropright } from "react-icons/io";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "../../../components/ui/sheet";
import { Button } from "../../../components/ui/button";
import { ScrollArea } from "../../../components/ui/scroll-area";
import Link from "next/link";

const Page = () => {
  const featuredarray = [
    {
      url: "/programdetail",
      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",
      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/enterpreneurship.png",
      caption: "Entrepreneurship Bootcamp!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/evaluate.png",
      caption: "Ideate, Innovate, Elevate!!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/women.png",
      caption: "Womenpreneur Program!",
      arrow: "/icons/roundarrow.svg",
    },
    {
      url: "/programdetail",

      img: "/landing/incubation.png",
      caption: "Startup Incubation Program!",
      arrow: "/icons/roundarrow.svg",
    },
  ];
  const [visibleCount, setVisibleCount] = useState(20);
  const [expanded, setExpanded] = useState(false);

  const toggleShowMore = () => {
    if (expanded) {
      setVisibleCount(20);
    } else {
      setVisibleCount(featuredarray.length);
    }
    setExpanded(!expanded);
  };
  const [selectedValues, setSelectedValues] = React.useState<string[]>([]);
  const [selectedInfo, setSelectedInfo] = React.useState<string[]>([]);

  console.log(selectedValues, selectedInfo); // Temporary usage to avoid ESLint error

  const [search, setSearch] = React.useState<string>("");
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectedValues((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };
  const handleInfoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectedInfo((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  return (
    <>
      <div className=" mx-auto ">
        <section>
          <div
            className="relative w-full bg-cover bg-center bg-no-repeat rounded-3xl h-[230px] lg:h-[400px] flex flex-col justify-end lg:justify-center items-center text-white before:absolute before:inset-0 before:bg-black/60"
            style={{
              backgroundImage: "url('/exploreprograms/bg-explore.png')",
            }}
          >
            <div className="z-10 text-center py-10">
              <h1>
                Explore Our <span className="text-green-600">Programs!</span>
              </h1>
              <div className="w-[90%]  mx-auto">
                <p>
                  Find the right program to kickstart your practical journey.
                </p>
              </div>
            </div>{" "}
          </div>
        </section>
        <Sheet>
          <SheetTrigger>
            <Button
              variant={"ghost"}
              size={"sm"}
              className="md:hidden my-3 mx-1  bg-black border-2 border-gray-200"
            >
              {/* <Menu /> */}
              <div className="flex items-center w-[100px] justify-between ">
                <div className="flex gap-2">
                  <Image
                    src="/icons/filter.svg"
                    width={12}
                    height={12}
                    alt="favourite"
                    className=" "
                  />
                  <p className="font-bold text-white">Filters</p>
                </div>
                <IoIosArrowDropright />
              </div>
            </Button>
          </SheetTrigger>
          <SheetContent side={"left"} className="p-0">
            <div className="px-2 py-5 bg-[#313131] text-[#F1F1F1] h-[100vh] ">
              <section className=" bg-[#313131] text-[#F1F1F1]">
                <div className="bg-[#313131] p-2 rounded-xl">
                  <label className="flex items-center gap-2 bg-black p-2 rounded-xl">
                    {/* <FileSearch className="text-white text-lg" /> */}
                    <Image
                      src="/icons/search.svg"
                      width={20}
                      height={20}
                      alt="search"
                    />
                    <input
                      type="text"
                      placeholder="Search Programs"
                      className="bg-transparent text-white placeholder-gray-400 outline-none w-full"
                    />
                  </label>
                </div>
                <hr className="mx-4" />

                <ScrollArea className="p-4 h-[100vh] md:h-full overflow-auto bg-[#313131] text-[#F1F1F1]">
                  <h6 className="font-bold">Category:</h6>
                  <ul className="py-4 space-y-4 md:space-y-6">
                    {[
                      { name: "Startup Launchpad", label: "Startup Launchpad" },
                      {
                        name: "Innovation Accelerator",
                        label: "Innovation Accelerator",
                      },
                      {
                        name: "Entrepreneur Bootcamp",
                        label: "Entrepreneur Bootcamp",
                      },
                      {
                        name: "Womenpreneur Initiative",
                        label: "Womenpreneur Initiative",
                      },
                      {
                        name: "Tech Ventures Program",
                        label: "Tech Ventures Program",
                      },
                      {
                        name: "Creative Ideation Lab",
                        label: "Creative Ideation Lab",
                      },
                      {
                        name: "Social Impact Hub",
                        label: "Social Impact Hub",
                      },
                      {
                        name: "dePitch Perfect Academynmark",
                        label: "Pitch Perfect Academy",
                      },
                      {
                        name: "Business Growth Studio",
                        label: "Business Growth Studio",
                      },
                      {
                        name: "Young Innovators Program",
                        label: "Young Innovators Program",
                      },
                    ].map((country) => (
                      <li
                        key={country.name}
                        className="flex justify-between items-center"
                      >
                        <div className="flex gap-2 items-center">
                          <label htmlFor={country.name} className="">
                            {country.label}
                          </label>
                        </div>
                        <input
                          type="checkbox"
                          name={country.name}
                          value={country.name}
                          onChange={handleCheckboxChange}
                          className="w-3 h-3"
                        />
                      </li>
                    ))}
                  </ul>
                  <h6>Level:</h6>
                  <ul className="py-4 space-y-4 md:space-y-6">
                    {["Beginner", "Intermediate", "Advance"].map((program) => (
                      <li
                        key={program}
                        className="flex justify-between items-center"
                      >
                        <label htmlFor={program.toLowerCase()} className="">
                          {program}
                        </label>
                        <input
                          type="checkbox"
                          name={program.toLowerCase()}
                          value={program.toLowerCase()}
                          onChange={handleInfoChange}
                          className="w-3 h-3"
                        />
                      </li>
                    ))}
                  </ul>
                  <h6>Duration:</h6>
                  <ul className="py-4 space-y-4 md:space-y-6">
                    {["1 Month", "2 Month", "3 Month", "5 Month", "1 Year"].map(
                      (type) => (
                        <li
                          key={type}
                          className="flex justify-between items-center"
                        >
                          <label htmlFor={type} className="">
                            {type}
                          </label>
                          <input
                            type="checkbox"
                            name={type}
                            value={type}
                            onChange={handleInfoChange}
                            className="w-4 h-4"
                          />
                        </li>
                      )
                    )}
                  </ul>
                </ScrollArea>
              </section>
            </div>
          </SheetContent>
        </Sheet>
        <div className="md:flex md:justify-around md:gap-3 ">
          <section className="hidden md:block w-[20%] md:w-[35%] lg:w-[25%]">
            <div className=" rounded-3xl p-4 md:p-0 bg-[#313131]">
              <div className="hidden md:flex items-center gap-2 p-4 ">
                <Image
                  src="/icons/filter.svg"
                  width={20}
                  height={20}
                  alt="filter"
                  className=""
                />
                <h6 className="font-bold">Filters</h6>
              </div>
              <div className="flex justify-center">
                <div className="flex justify-evenly bg-black rounded-lg px-3 w-[90%] ">
                  <Image
                    src="/icons/search.svg"
                    width={16}
                    height={16}
                    alt="search"
                  />
                  <input
                    placeholder="Search Scholarships..."
                    name="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border-none bg-black outline-none focus:ring-0 flex-1 p-2 placeholder:text-[12px] text-white w-[50%] rounded-lg"
                  />
                </div>
              </div>
              <hr className="mx-4 md:m-6" />
              <ScrollArea className="lg:p-4 p-3 h-[500px] md:h-full overflow-auto">
                <h6 className="font-bold">Category:</h6>
                <ul className="py-4 space-y-4 md:space-y-6">
                  {[
                    { name: "Startup Launchpad", label: "Startup Launchpad" },
                    {
                      name: "Innovation Accelerator",
                      label: "Innovation Accelerator",
                    },
                    {
                      name: "Entrepreneur Bootcamp",
                      label: "Entrepreneur Bootcamp",
                      // img: "/canada.png",
                    },
                    {
                      name: "Womenpreneur Initiative",
                      label: "Womenpreneur Initiative",
                      // img: "/italy.png",
                    },
                    {
                      name: "Tech Ventures Program",
                      label: "Tech Ventures Program",
                      // img: "/uk.png",
                    },
                    {
                      name: "Creative Ideation Lab",
                      label: "Creative Ideation Lab",
                      // img: "/ireland.png",
                    },
                    {
                      name: "Social Impact Hub",
                      label: "Social Impact Hub",
                      // img: "/new-zealand.png",
                    },
                    {
                      name: "dePitch Perfect Academynmark",
                      label: "Pitch Perfect Academy",
                      // img: "/denmark.png",
                    },
                    {
                      name: "Business Growth Studio",
                      label: "Business Growth Studio",
                      // img: "/france.png",
                    },
                    {
                      name: "Business Growth Studio",
                      label: "Young Innovators Program",
                      // img: "/france.png",
                    },
                  ].map((country) => (
                    <li
                      key={country.name}
                      className="flex justify-between items-center"
                    >
                      <div className="flex gap-2 items-center">
                        <label htmlFor={country.name} className="">
                          {country.label}
                        </label>
                      </div>
                      <input
                        type="checkbox"
                        name={country.name}
                        value={country.name}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4"
                      />
                    </li>
                  ))}
                </ul>
                <h6>Level:</h6>
                <ul className="py-4 space-y-4 md:space-y-6">
                  {["Beginner", "Intermediate", "Advance"].map((program) => (
                    <li
                      key={program}
                      className="flex justify-between items-center"
                    >
                      <label htmlFor={program.toLowerCase()} className="">
                        {program}
                      </label>
                      <input
                        type="checkbox"
                        name={program.toLowerCase()}
                        value={program.toLowerCase()}
                        onChange={handleInfoChange}
                        className="w-4 h-4"
                      />
                    </li>
                  ))}
                </ul>
                <h6>Duration:</h6>
                <ul className="py-4 space-y-4 md:space-y-6">
                  {["1 Month", "2 Month", "3 Month", "5 Month", "1 Year"].map(
                    (type) => (
                      <li
                        key={type}
                        className="flex justify-between items-center"
                      >
                        <label htmlFor={type} className="">
                          {type}
                        </label>
                        <input
                          type="checkbox"
                          name={type}
                          value={type}
                          onChange={handleInfoChange}
                          className="w-4 h-4"
                        />
                      </li>
                    )
                  )}
                </ul>
              </ScrollArea>
            </div>
          </section>
          <section className="md:w-[90%] w-full">
            {/* All University Section */}
            <div className="flex flex-col md:flex-row justify-between">
              <div className="md:py-2 flex flex-col ">
                <h3 className="italic font-medium">Explore Programs! </h3>
                <p>Showing 156 programs for startup launchpad:</p>
                {/* <p className="text-sm">Showing Scholarships in United States:</p> */}
              </div>
              <div className="flex items-center  justify-start md:justify-center gap-4 mt-4 md:mt-0">
                <button className="bg-[#313131] rounded-full  flex items-center gap-2 px-4 py-2 text-white">
                  <Image
                    src="/icons/sort.svg"
                    alt="sort"
                    width={100}
                    height={100}
                    className="w-4 h-4"
                  />
                  Sort by
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6 py-5 px-2">
              {featuredarray.slice(0, visibleCount).map((item, index) => (
                <div
                  key={index}
                  className="relative rounded-lg md:rounded-2xl overflow-hidden shadow-lg"
                >
                  <Link href={item.url}>
                    <Image
                      src={item.img}
                      alt={item.caption}
                      width={400}
                      height={400}
                      className="w-full h-[150px] md:h-[250px] object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                    <div className="absolute bottom-2 left-0 md:bottom-4 flex items-center bg-white/20 backdrop-blur-md mx-1 py-1 px-2 md:px-4 md:py-3 rounded-2xl text-white">
                      <p className="text-[10px] font-medium md:font-normal md:text-sm lg:w-4/5">
                        {item.caption}
                      </p>
                      <Image
                        src={item.arrow}
                        alt="arrow"
                        width={24}
                        height={24}
                        className="ml-2 w-[16px] h-[16px] md:w-[22px] md:h-[22px]"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {featuredarray.length > 20 && (
              <div className="flex justify-center pb-10">
                <Button
                  onClick={toggleShowMore}
                  className=" text-white  hover:bg-black bg-black underline underline-offset-4 "
                >
                  {expanded ? "Show Less" : "Show More"}
                  <Image
                    src="/icons/arrowDown.svg"
                    alt="arrow"
                    width={20}
                    height={20}
                  />
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default Page;
