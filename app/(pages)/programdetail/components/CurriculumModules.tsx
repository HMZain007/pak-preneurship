// import ProgramDetailAccordian from "../../../components/reusable/ProgramDetailAccordian";
import Image from "next/image";
import React from "react";
import ProgramDetailAccordian from "../../../../components/reusable/ProgramDetailAccordian";

const CurriculumModules = () => {
  return (
    <>
      <section className="w-[95%] mx-auto" id="Curriculum & Modules">
        <div className="md:flex w-full md:gap-10 items-center">
          <div className="md:w-1/2 md:block hidden">
            <Image
              src="/programdetail/side.png"
              alt="programdetail"
              width={200}
              height={200}
              className="h-[500px] w-[500px] lg:h-[700px] lg:w-[600px] rounded-3xl"
            />
          </div>

          <div className="md:w-1/2">
            <h4 className="lg:w-1/2 font-medium">
              Modules and <em className="text-green-300">Curriculum!</em>
            </h4>
            <ProgramDetailAccordian
              items={[
                {
                  heading: "Business Planning & Strategy",
                  answer:
                    "Blending vision with action—planning sets the “what” and “why,” while strategy tackles the “how.”",
                  line1: ` Detailed document laying out the company's objectives, target market`,
                  line2:
                    " Competitive landscape, financial projections, and operational structure.",
                  line3: " The Plan for making it all happen.",
                  line4: " Figuring out how to stand out from competitors.",
                  line5:
                    " Allocate resources effectively, and adapt to changes in the market.",
                },
                {
                  heading: "Product Development & Prototyping",
                  answer: `They&#39;re about turning “what if” into “here it is."`,
                  line1:
                    " Creating a product to meet a market need or customer demand",
                  line2:
                    " Brainstorming ideas—sometimes based on user feedback, market gaps, or tech advancements.",
                  line3:
                    " Build early versions of the product to test and tweak.",
                },
                {
                  heading: "Marketing & Branding",
                  answer:
                    "Pushes the product out; Pull peoples in by giving it meaning. good marketing gets attention, great branding keeps it.",
                  line1:
                    " Connects with audience, builds identity, and drives growth.",
                  line2:
                    " Takes to promote its products or services and get people to buy them.",
                  line3: " Shaping how people perceive the company or product.",
                  line4: " Pull peoples in by giving it meaning.",
                },
                {
                  heading: "Financial Management & Funding",
                  answer:
                    "Keeps the books balanced and the strategy sharp; and brings in the resources to make it all possible. keeping a business financially alive.",
                  line1: ` Handling a company's money—keeping it healthy day-to-day`,
                  line2: " Securing the cash to grow.",
                  line3: ` Overseeing a business's finances to make sure it runs smoothly and meets its goals.`,
                  line4:
                    " How a business gets the money it needs to start, expand, or keep going.",
                  line5: "Keeps the books balanced and the strategy sharp.",
                },
                {
                  heading: "Legal & Operational Setup",
                  answer:
                    "Builds the guardrails; lays the tracks to run on. Turn an idea into a functioning entity.",
                  line1:
                    " Foundational steps a business takes to get off the ground and run smoothly.",
                  line2:
                    " Covering the rules it follows and the systems it uses.",
                  line3: " Making sure the business complies with laws.",
                  line4:
                    " The right structure in place and how the business organizes itself to get work done.",
                  line5:
                    " Builds the guardrails; lays the tracks to run on, Turn an idea into a functioning entity.",
                },
                {
                  heading: "Growth & Scaling",
                  answer: `Grow by hustling harder, but it scales by working smoother. hand-in-hand—growth creates opportunities, scaling makes them manageable.`,
                  line1: " Taking a business to the next level",
                  line2:
                    " Expanding its reach and capacity increases its revenue, customer base, or market presence.",
                  line3: ` What's already working and growth with efficiency in mind.`,
                  line4:
                    " Handling more without proportionally increasing costs or complexity.",
                  line5:
                    "Hand-in-hand—growth creates opportunities, scaling makes them manageable.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default CurriculumModules;
