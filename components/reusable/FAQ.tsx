"use client";

// import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
  // description: string;
}

interface FAQProps {
  title: string;
  description: string;
  items: FAQItem[];
}

// Function to convert URLs into clickable links
const renderAnswer = (answer: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return answer.split(urlRegex).map((part, index) =>
    part.match(urlRegex) ? (
      <a
        key={index}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 underline hover:text-blue-300"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
};
export default function FAQ({ title, description, items }: FAQProps) {
  return (
    <section className="flex justify-start mt-8">
      {/* Wrapper Div */}
      <div className="w-full mx-auto">
        <div className="text-center w-full lg:w-[60%] mx-auto">
          <h4 className=" font-bold text-center text-white lg:my-6">{title}</h4>
          <p>{description}</p>
        </div>
        {/* Accordion */}
        <Accordion type="single" collapsible className="lg:space-y-4  lg:my-8">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`faq-${index}`} className="">
              <AccordionTrigger className=" text-gray-200 md:py-4 md:px-2 rounded-lg  transition-colors text-left">
                <p className="font-medium italic">{item.question}</p>
              </AccordionTrigger>
              <AccordionContent className=" p-2 text-gray-200  rounded-b-md">
                <p>{renderAnswer(item.answer)}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
