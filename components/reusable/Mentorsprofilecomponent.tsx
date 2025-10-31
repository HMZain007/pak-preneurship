import Image from "next/image";
import React from "react";
interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

interface MentorsProfileProps {
  profileImage: string;
  name: string;
  title: string;

  role: string;
  aboutMe: string[];
  experience: string;
  skills: string[];
  socialLinks: SocialLinks;

  dividerImage: string;
  portfolioImages: string[];
  backgroundImage: string;
  images: string[];

  separatorImage: string;
}

const MentorsProfileComponent: React.FC<MentorsProfileProps> = ({
  profileImage,
  name,
  role,
  aboutMe,
  experience,
  skills,
  socialLinks,
  portfolioImages,
}) => {
  return (
    <section className=" mx-auto p-5">
      <div className="bg-black">
        <div className="lg:flex lg:flex-row w-full justify-center gap-2 ">
          <div className="lg:w-[30%] w-full flex justify-center items-center lg:justify-start ">
            <Image
              src={profileImage}
              alt={name}
              width={500}
              height={500}
              className="md:w-[350px] w-[320px] rounded-2xl h-[270px] md:h-[300px] lg:h-[410px] xl:w-[400px] object-cover"
            />
          </div>

          <div className="relative flex lg:w-[70%] items-center gap-4 border border-[#9D9D9D80] rounded-2xl py-1 px-2 bg-[#212121] overflow-hidden lg:h-[410px] mt-5 lg:mt-0">
            {/* Background Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-10"
              style={{ backgroundImage: "url('/contactuspage/image.png')" }}
            ></div>

            {/* Content */}
            <div className="w-full space-y-2 p-2 md:p-0">
              <p>About Me!</p>
              <div className="md:flex justify-between w-full">
                <h6 className="font-semibold">{name}</h6>
                <p className="text-green-500">{role}</p>
              </div>

              {aboutMe.map((paragraph, index) => (
                <p className="text-[14px]" key={index}>
                  {paragraph}
                </p>
              ))}

              {/* Divider */}
              <Image
                src="/Line.png"
                alt="divider"
                width={400}
                height={100}
                className="w-full py-2"
              />

              {/* Experience & Skills */}
              <div className="lg:flex lg:justify-between items-center">
                <div className="lg:w-1/2 space-y-4">
                  <p className="font-medium text-[17px]">
                    Years of Experience:
                  </p>
                  <p className="text-[14px]">{experience}</p>
                </div>
                <div className="lg:w-1/2 flex flex-col lg:items-center">
                  <div className="flex flex-col gap-2">
                    <p className="font-medium text-[16px]">My Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <button
                          key={index}
                          className="bg-[#FFFFFF29] rounded-full py-1 px-4 text-[14px]"
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <p className="font-medium text-[16px]">Social Media:</p>
                <div className="flex justify-start items-center gap-4 mt-2">
                  {socialLinks.facebook && (
                    <Image
                      src="/icons/fb.svg"
                      alt="fb"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  )}
                  {socialLinks.instagram && (
                    <Image
                      src="/icons/insta.svg"
                      alt="insta"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  )}
                  {socialLinks.linkedin && (
                    <Image
                      src="/icons/linkedin.svg"
                      alt="linkedin"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="relative mt-2 border border-[#9D9D9D80] rounded-2xl bg-[#212121] overflow-hidden">
            <div className="absolute inset-0 bg-[url('/contactuspage/image.png')] bg-cover bg-center opacity-10"></div>
            <p className="mx-4 my-2">My Portfolio!</p>

            <div className="grid grid-cols-2 md:grid-cols-3 items-center justify-items-center m-4">
              {portfolioImages?.map((image, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center w-full h-[150px] border border-gray-600"
                >
                  <Image
                    src={image}
                    alt={`portfolio-${index}`}
                    width={500}
                    height={500}
                    className="lg:w-[150px] md:w-[150px] w-[100px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorsProfileComponent;
