"use client";
import Image from "next/image";
import { IoClose } from "react-icons/io5";
import { useEffect } from "react";

export default function SuccessModel({ setIsSubmitted }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <>
      {/* Full-Screen Modal Background */}
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black max-md:px-5 opacity-85">
        {/* White Modal Box */}
        <div className="bg-white p-6 rounded-lg shadow-lg text-center max-md:w-full md:w-[700px] h-auto relative">
          <div className="flex justify-center">
            <Image
              src="/images/success.svg"
              alt="Success"
              width={153}
              height={153}
            />
          </div>
          <h3 className=" text-[28px] md:text-[34px] font-inter font-semibold mt-3">
            Your application has been submitted
          </h3>
          {/* Close Button */}
          <button
            onClick={() => setIsSubmitted(false)}
            className="absolute top-2 right-2 p-2 cursor-pointer rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <IoClose className="text-xl" />
          </button>
        </div>
      </div>
    </>
  );
}
