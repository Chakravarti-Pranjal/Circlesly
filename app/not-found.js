"use client";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-100  ">
      <div className="relative  w-[410px] h-[410px] ">
        <Image
          src="/images/404.svg"
          alt="404 Not Found"
          layout="fill"
          objectFit="contain"
        />
      </div>
      <h1 className="md:text-[40px] text-[25px] poppins-bold text-black mt-2">
        Page not found
      </h1>
      <p className="text-gray-500 poppins-reguler  text-[20px] md:text-[32px] mb-10">
        Sorry, this page is not available
      </p>
    </div>
  );
}
