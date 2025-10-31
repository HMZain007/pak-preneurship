import Image from "next/image";
import React from "react";

const HowItWorks = () => {
  return (
    <section
      className="lg:py-16 pt-10 mx-auto"
      style={{
        backgroundImage: "url('/vector-4.svg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className=" w-[95%] mx-auto">
        <div className="lg:w-3/5 text-center mx-auto">
          <div>
            <h3 className="md:pb-4 pb-2">
              How it <em className="text-green-300">Works!</em>
            </h3>
            <p>
              From idea to impact{" "}
              <strong className="tracking-wider">
                <em>
                  <span className="text-green-300 font-bold">PAK</span>
                  PRENEURSHIP
                </em>
              </strong>{" "}
              guides you step-by-step with mentorship, resources, and support to
              turn your vision into a thriving business.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 grid-cols-1 gap-1 lg:gap-5 lg:h-[300px] xl:h-[300px] my-5 md:my-10 space-y-5">
          <div className="relative text-left flex flex-col gap-2">
            <Image
              src="/icons/application.svg"
              alt="application"
              width={100}
              height={100}
              className="w-10"
            />
            <Image
              src="/landing/arrow-down.svg"
              alt="arrow"
              width={100}
              height={100}
              className="absolute top-0 xl:-top-2 left-[30%] xl:left-[26%] w-[180px] xl:w-[240px] hidden lg:block"
            />
            <div>
              <p className="font-semibold">Ideation & Application:</p>
              <p className="text-[12px] md:text-sm pt-1">
                Share your business idea and apply to join our programs, where
                innovative concepts are welcomed and evaluated.
              </p>
            </div>
          </div>

          <div className="relative flex flex-col gap-2 justify-end">
            <Image
              src="/icons/computer.svg"
              alt="computer"
              width={120}
              height={120}
              className="w-10"
            />
            <Image
              src="/landing/arrow-up.svg"
              alt="arrow"
              width={140}
              height={140}
              className="absolute top-7 right-0 xl:right-0 w-[170px] xl:w-[220px] hidden lg:block"
            />
            <div>
              <p className="font-semibold">Mentorship & Training:</p>
              <p className="text-[12px] md:text-sm pt-1">
                Gain access to expert mentors, workshops, and training sessions
                to refine your skills and develop a solid business plan.
              </p>
            </div>
          </div>

          <div className="relative text-left flex flex-col gap-2">
            <Image
              src="/icons/education.svg"
              alt="education"
              width={100}
              height={100}
              className="w-10"
            />
            <Image
              src="/landing/arrow-down.svg"
              alt="arrow"
              width={140}
              height={140}
              // className="absolute top-0 left-[40%] w-[180px] xl:w-[200px] hidden lg:block"
              className="absolute top-3 lg:-top-2 lg:w-[250px] xl:-top-4 left-[30%] xl:left-[25%] w-[180px] xl:w-[270px] hidden lg:block"
            />
            <div>
              <p className="font-semibold">Incubation & Resources:</p>
              <p className="text-[12px] md:text-sm pt-1">
                Utilize our workspace, tools, and resources to build, prototype,
                and launch your startup with hands-on support.
              </p>
            </div>
          </div>

          <div className="relative flex flex-col gap-2 justify-end">
            <Image
              src="/icons/networking.svg"
              alt="networking"
              width={100}
              height={100}
              className="w-10"
            />
            {/* <Image
              src="/landing/arrow-up.svg"
              alt="arrow"
              width={50}
              height={50}
              className="absolute -top-14 right-[70%] hidden lg:block"
            /> */}
            <div>
              <p className="font-semibold">Growth & Networking:</p>
              <p className="text-[12px] md:text-sm pt-1">
                Connect with investors, pitch your ideas, and expand your
                network to scale your business and achieve long-term success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
