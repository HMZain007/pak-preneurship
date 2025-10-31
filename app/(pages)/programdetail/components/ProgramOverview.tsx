import Image from "next/image";
import React from "react";

interface ProgramOverviewProps {
  bgImage: string;
  title: string;
  highlight: string;
  description: string[];
  purposeHeading: string;
  aimHeading: string;
  keyPoints: string[];

  durationTitle: string;
  duration: string[];
  highlightsTitle: string;
  highlights: string[];
}

const ProgramOverview: React.FC<ProgramOverviewProps> = ({
  bgImage,
  title,
  highlight,
  description,
  purposeHeading,
  aimHeading,
  keyPoints,
  durationTitle,
  duration,
  highlightsTitle,
  highlights,
}) => {
  return (
    <section className="w-[100%] mx-auto" id="Program Overview">
      <Image
        src={bgImage}
        alt="Program Overview"
        width={2000}
        height={2000}
        className="w-full h-[100px] md:h-[60vh] object-cover rounded-2xl"
      />
      <div className="text-[#F1F1F1] py-5">
        <h4>
          {title} <em className="text-green-300">{highlight}</em>
        </h4>
        {description.map((para, index) => (
          <div key={index}>
            {" "}
            {/* ✅ Key moved to the outer div */}
            <p className="text-[#F1F1F1]">{para}</p>
          </div>
        ))}
      </div>
      <div className="space-y-1">
        <p className="font-bold">{purposeHeading}</p>
        <p>{aimHeading}</p>
        <ol
          style={{
            listStyleType: "decimal",
            paddingLeft: "20px",
            marginLeft: "10px",
          }}
        >
          {keyPoints.map((point, index) => (
            <li key={index} style={{ paddingLeft: "5px" }}>
              {point}
            </li>
          ))}
        </ol>
      </div>
      <div className="md:flex w-full gap-10 my-5">
        <div className="md:w-1/2 space-y-3">
          <p>
            {" "}
            <strong>
              <em>{durationTitle}</em>
            </strong>
          </p>
          {duration.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>
        <div className="md:w-1/2 space-y-3">
          <p>
            <strong>
              <em>{highlightsTitle}</em>
            </strong>
          </p>
          {highlights.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramOverview;
