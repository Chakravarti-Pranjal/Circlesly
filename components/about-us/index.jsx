"use client";
import Choose from "../ui/about-us/choose";
import MissionVision from "../ui/about-us/mission-vision";
import AboutSection from "../ui/about-us/about-section";
import Subscribe from "../ui/home/subscribe";

export default function About() {
  return (
    <div className="">
      {/* about con<>tainer */}
      <div className="w-full px-4 py-10 md:h-[450px]  bg-gray-200  flex justify-center items-center">
        <div className="text-center">
          <h1 className="text-[54px] Montserrat font-extrabold text-[#022360]">
            About Us
          </h1>
          <p className="md:text-[22px] max-md:text-[12px] poppins-regular text-[#000000CC]">
            If you’re seeking to optimize your processes, enhance your impact,
            or overcome specific
            <br className="hidden md:block" /> obstacles, we provide the resources and support to turn your
            challenges into opportunities. Let’s <br className="hidden md:block" /> solve it together.
          </p>
        </div>
      </div>

      {/* about content */}
      <Choose />
      {/* mission and vision */}
      <MissionVision />

      <AboutSection />

      {/* subscribe */}
      <Subscribe />
    </div>
  );
}
