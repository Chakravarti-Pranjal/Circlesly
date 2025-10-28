"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function MissionVision() {
  const router = useRouter();
  return (
    <section className="px-6 md:px-16 py-10">
      <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2  gap-x-[30px] items-center">
        {/* Left Section: Heading & Cards */}
        <div>
          <div className="mb-5">
            <h1 className="Montserrat font-semibold text-[18px] text-[#252A34]">
              Mission & Vision
            </h1>
          </div>

          <div className="xl:leading-[50px] max-md:leading-[35px] mb-5">
            <h1 className="Montserrat font-bold max-md:text-[30px] md:text-[39px] text-[#252A34]">
              Johnathan Carter's <br /> Servant Ministries
            </h1>
          </div>

          <div className="leading-[25px]">
            <p className="poppins-regular text-[#000000CC] text-[17px] opacity-80">
              If you’re seeking to optimize your processes, enhance your impact,
              or overcome specific obstacles, we provide the resources and
              support to turn your challenges into opportunities. Let’s solve it
              together.
            </p>
          </div>

          {/* Mission Card */}
          <div className="border border-[#022360] rounded-lg mt-10 px-6 py-8 max-lg:h-auto   w-full shadow-md">
            <div className="flex items-center gap-x-3 mb-[20px]">
              <Image
                src="/images/wright.svg"
                alt="Mission"
                width={26}
                height={28}
              />
              <h1 className="poppins-semibold text-[20px] text-[#022360]">
                Our mission
              </h1>
            </div>
            <p className="text-[15px] leading-[22px] text-[#000000CC] poppins-regular opacity-80">
              If you’re seeking to optimize your processes, enhance your impact,
              or overcome specific obstacles, we provide the resources and
              support to turn your challenges into opportunities. Let’s solve it
              together If you’re seeking to optimize your processes, enhance
              your impact, or overcome specific obstacles, we provide the
              resources and support to turn your challenges into opportunities.
              Let’s solve it together..
            </p>
          </div>

          {/* Vision Card */}
          <div className="border border-[#022360] rounded-lg mt-6 px-6 py-10 max-lg:h-auto xl:h-[220px] w-full shadow-md">
            <div className="flex items-center gap-x-3 mb-[20px]">
              <Image
                src="/images/aboutIcon.svg"
                alt="Vision"
                width={26}
                height={28}
              />
              <h1 className="poppins-semibold text-[20px] text-[#022360]">
                Our vision
              </h1>
            </div>
            <p className="text-[15px] leading-[22px] text-[#000000CC] poppins-regular opacity-80">
              If you’re seeking to optimize your processes, enhance your impact,
              or overcome specific obstacles, we provide the resources and
              support to turn your challenges into opportunities. Let’s solve it
              together If you’re seeking to optimize your processes, enhance
              your impact, or r..
            </p>
          </div>
        </div>

        {/* Right Section: Image & Centered Button */}
        <div className="w-full h-full flex flex-col items-center">
          {/* Image Section */}
          <div className="w-full h-full hidden xl:flex relative">
            <Image
              src="/images/aboutHand.svg"
              alt="Mission Vision"
              layout="fill"
              objectFit="cover"
            />
          </div>

          {/* Button Section */}
          <div className="w-full flex justify-center mt-4">
            <button
              onClick={() => router.push("/contact")}
              className="w-full h-[60px] bg-[#3B5998] text-white text-[22px] cursor-pointer poppins-semibold"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
