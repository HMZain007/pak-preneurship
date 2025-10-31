"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";

const SuccessStories = () => {
  const testimonials = [
    {
      id: 1,
      text: `"PAKPRENEURSHIP Transformed My Idea Into A Thriving Business! The Mentorship And Resources Provided Were Invaluable In Helping Me Navigate The Entrepreneurial Journey."`,
      author: "Areeba A., Founder Of GreenPak Solutions.",
      authorImage: "/landing/areeba.png",
      videoImage: "/landing/areeba.png",
    },
    {
      id: 2,
      text: `"The Startup Incubation Program Gave Me The Confidence And Tools To Launch My Tech Startup With A Solid Foundation."`,
      author: "Junaid K., CEO of TechNova.",
      authorImage: "/landing/junaid-v.jpg",
      videoImage: "/landing/junaid-v.jpg",
    },
    {
      id: 3,
      text: `"This Program Has Been A Game-Changer! The Insights, Network, And Practical Knowledge Have Been Invaluable."`,
      author: "Atiqa B., Co-Founder of InnovateX.",
      authorImage: "/landing/atiqa.png",
      videoImage: "/landing/atiqa.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const testimonialRefs = useRef<(HTMLDivElement | null)[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoScroll = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
  }, [testimonials.length]);

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startAutoScroll]);

  useEffect(() => {
    if (containerRef.current && testimonialRefs.current[currentIndex]) {
      const container = containerRef.current;
      const activeElement = testimonialRefs.current[currentIndex];

      container.scrollTo({
        top: activeElement.offsetTop - container.offsetTop,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  const handleMouseEnter = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleMouseLeave = () => {
    startAutoScroll();
  };

  return (
    <section className="my-10 md:mt-16 mx-3">
      <div className="lg:flex w-full">
        <div className="lg:w-1/2 mb-5 md:mb-0">
          <div className="lg:w-[88%]">
            <h3 className="">
              Our Success <em className="text-green-300">Stories!</em>
            </h3>
            <p className="md:py-5 pb-4">
              Discover inspiring journeys of entrepreneurs who turned their
              dreams into reality with{" "}
              <strong className="tracking-wider">
                <span className="text-green-600 font-bold">PAK</span>PRENEURSHIP
              </strong>{" "}
              where innovation meets success.
            </p>
          </div>
          <Link href="/exploreprograms">
            <button className="bg-[#00A651] flex items-center text-white px-6 py-3 rounded-full">
              Get Started Now{" "}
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

        <div
          ref={containerRef}
          className="h-[150px] md:h-[200px] lg:w-1/2 overflow-y-auto space-y-6 py-6 scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              ref={(el) => {
                testimonialRefs.current[index] = el;
              }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className={`flex items-center md:gap-6  bg-[#313131] text-white md:p-3 rounded-xl transition-opacity duration-100 ${
                index === currentIndex ? "opacity-100" : "opacity-50"
              }`}
            >
              <div className="w-2/3 p-2">
                <p className="italic">{testimonial.text}</p>
                <div className="flex items-center gap-2 md:gap-4 mt-4">
                  <Image
                    src={testimonial.authorImage}
                    alt="Author"
                    width={100}
                    height={100}
                    className="w-8 h-8 rounded-full border"
                  />
                  <p>{testimonial.author}</p>
                </div>
              </div>

              <div className="relative">
                <Image
                  src={testimonial.videoImage}
                  alt="Video Thumbnail"
                  className="rounded-lg w-[100px] md:w-[160px] p-1"
                  width={100}
                  height={100}
                />
                {/* <button className="absolute inset-0 flex items-center justify-center">
                  <FaPlay className="text-white text-[8px] md:text-3xl bg-green-500 md:p-3 rounded-full" />
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
