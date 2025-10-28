"use client";
import { useState } from "react";
import Image from "next/image";

export default function OurServices() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const services = [
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "Web Development",
      desc: "If you’re seeking to optimize your processes, enhance your impact, or overcome specific obstacles, we provide the resources and support to solve it together. We specialize in creating scalable web applications with the latest technologies like React, Next.js, and Node.js.",
    },
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "App Development",
      desc: "We build high-performance mobile applications with seamless user experience, ensuring efficiency and scalability for your business growth. Our team develops both Android & iOS apps using React Native and Flutter to ensure cross-platform compatibility.",
    },
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "UI/UX Design",
      desc: "We craft visually appealing and user-friendly interfaces to ensure seamless user experiences across all devices. Our design team uses Figma & Adobe XD to create stunning UI/UX prototypes before development.",
    },
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "SEO Optimization",
      desc: "Our SEO strategies improve your search engine rankings, increasing your online visibility and organic traffic. We implement keyword research, link building, and technical SEO optimizations to boost search rankings.",
    },
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "SEO Optimization",
      desc: "Our SEO strategies improve your search engine rankings, increasing your online visibility and organic traffic. We implement keyword research, link building, and technical SEO optimizations to boost search rankings.",
    },
    {
      image: "/images/dot.svg",
      downIcon: "/images/down.svg",
      title: "SEO Optimization",
      desc: "Our SEO strategies improve your search engine rankings, increasing your online visibility and organic traffic. We implement keyword research, link building, and technical SEO optimizations to boost search rankings.",
    },
  ];

   // Group cards into 3 columns manually
  const columns = [[], [], []];
  services.forEach((card, index) => {
    columns[index % 3].push({ ...card, originalIndex: index });
  });

  return (
    <section className="px-6 md:px-16 py-10 bg-gradient-to-t from-pink-100 via-white to-pink-100">
      {/* Heading Section */}
      <div className="leading-10 text-center">
        <p className="text-[#022360] poppins-semibold max-md:text-[20px] md:text-[26px] uppercase">
          OUR SERVICES
        </p>
        <p className="text-[35px] md:text-[52px] font-extrabold Montserrat text-black mb-10">
          What we provide?
        </p>
      </div>

      <div className="flex flex-wrap gap-6 w-full">
      {/* 3 columns */}
      {columns.map((columnCards, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-6 w-full md:w-[48%] xl:w-[32%]">
          {columnCards.map((service, i) => (
            <div
              key={i}
              className="flex flex-col bg-[#FFFFFF] p-6 rounded-lg shadow-md transition-all duration-300 h-full"
            >
              {/* Icon */}
              <div className="mb-4">
                <Image
                  src={service.image}
                  width={40}
                  height={40}
                  alt="service icon"
                />
              </div>

              {/* Title */}
              <p className="text-[#022360] Montserrat font-extrabold max-md:text-[20px] md:text-[22px] uppercase">
                {service.title}
              </p>

              {/* Description */}
              <p
                className={`text-[#000000CC] leading-[27px] poppins-regular mt-4 md:text-[18px] max-md:text-[14px] ${
                  expandedIndex === service.originalIndex
                    ? "line-clamp-none"
                    : "line-clamp-2"
                }`}
              >
                {service.desc}
              </p>

              {/* Toggle */}
              <div className="mt-auto flex justify-start items-center pt-4">
                <button
                  onClick={() => toggleExpand(service.originalIndex)}
                  className="cursor-pointer"
                >
                  <Image
                    src={service.downIcon}
                    width={20}
                    height={20}
                    alt="down icon"
                    className={`transition-transform duration-300 ${
                      expandedIndex === service.originalIndex ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
    </section>
  );
}
