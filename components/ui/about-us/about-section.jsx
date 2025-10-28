"use client";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="px-6 md:px-16  pt-10 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2   items-center">
        {/* Who Are We Section (Text on Left, Image on Right) */}
        <div className="xl:pl-5 max-xl:mb-5">
          <h2 className=" max-md:text-[30px] md:text-[42px] Montserrat font-bold text-black mb-[13px]">
            Who are we?
          </h2>
          <p className="text-[#000000] md:text-[22px] max-md:text-[18px]  max-md:leading-[27px] md:leading-[33px] poppins-regular">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. The
            purpose of lorem ipsum is to create a natural looking block of text
            that doesn’t distract from the layout. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore.
          </p>
        </div>
        <div className="w-full  hidden xl:flex">
          <Image
            src="/images/who-we-are.svg"
            alt="Who we are"
            width={500}
            height={300}
            className="w-full h-auto"
          />
        </div>

        {/* What We Do Section (Image on Left, Text on Right) */}
        <div className="w-full hidden xl:flex relative flex-col">
          {/* Image */}
          <Image
            src="/images/what-we-do.svg"
            alt="What we do"
            width={500}
            height={300}
            className="w-full h-auto"
          />

          {/* Gradient on the Left with Blur Effect */}
          <div className="w-[327px] h-[489px] absolute top-[80%] left-[-40px] opacity-30 -z-10 bg-[#7306D2] rounded-full blur-[200px]"></div>
        </div>

        <div className="xl:px-10">
          <h2 className=" max-md:text-[30px] md:text-[42px] Montserrat font-bold text-black mb-[13px]">
            What we do?
          </h2>
          <p className="text-[#000000] max-md:text-[18px] md:text-[22px] max-md:leading-[28px]  xl:leading-[33px] poppins-regular">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. The
            purpose of lorem ipsum is to create a natural looking block of text
            that doesn’t distract from the layout. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore.
          </p>
        </div>
      </div>
    </section>
  );
}
