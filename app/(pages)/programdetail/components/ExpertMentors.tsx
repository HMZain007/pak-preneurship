import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ExpertMentorsProps {
  title: string;
  emphasizedText: string;
  description: string;
  instructors: {
    url: string;
    id: string;
    name: string;
    title: string;
    image: string;
    social: {
      facebook: string;
      instagram: string;
      linkedin: string;
    };
  }[];
}
const ExpertMentors = ({
  title,
  emphasizedText,
  description,
  instructors,
}: ExpertMentorsProps) => {
  return (
    <section className="w-[95%] mx-auto" id="Mentorship Profiles">
      <div className="md:flex w-full items-center my-10">
        <div className="md:w-1/2">
          <h4 className="lg:w-1/2 mb-2 md:mb-0 font-medium">
            {title} <em className="text-green-300">{emphasizedText}</em>
          </h4>
        </div>
        <p className="border-l border-gray-800 pl-4 md:w-1/2 py-2">
          {description}
        </p>
      </div>
      {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 xl:gap-6 py-6">
        {instructors.map((instructor, index) => (
          <div
            key={index}
            className="bg-[#313131] text-white p-2 md:p-4 rounded-2xl shadow-lg"
          >
            <Link href={`/mentorsflow#${instructor.id}`}>
              <div className="relative rounded-2lg overflow-hidden">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  width={300}
                  height={300}
                  className="w-[180px] h-[140px]  md:w-full md:h-[250px] object-cover"
                />
              </div>

              <div className="flex justify-center items-end gap-3 mt-3">
                <a
                  href={instructor.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TiSocialFacebookCircular className="text-xl md:text-2xl" />
                </a>
                <a
                  href={instructor.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SlSocialInstagram className="text-lg md:text-xl" />
                </a>
                <a
                  href={instructor.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SlSocialLinkedin className="text-lg md:text-xl" />
                </a>
              </div>

              <h6 className="text-center mt-3">{instructor.name}</h6>
              <p className="text-center text-[10px] md:text-sm leading-snug md:leading-normal">
                {instructor.title}
              </p>
            </Link>
          </div>
        ))}
      </div> */}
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
                  className="w-[180px] h-[140px]  md:w-full md:h-[200px] xl:h-[250px] object-cover bg-gradient-to-t from-black to-transparent opacity-100"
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
  );
};

export default ExpertMentors;
