"use client";

import React from "react";
import Image from "next/image";

export default function NoSolvedQuestions() {
  return (
    <>
      <div className="text-center md:mt-10 mb-5 md:text-left">
        <p className="text-gray-500 text-[16px] font-inter md:text-[25px] font-medium">
          Total Solved Questions
        </p>
        <p className="text-[18px] md:text-[25px] font-inter text-[#00000080] opacity-80 font-semibold">
          0
        </p>
      </div>

      <div className="flex justify-center items-center flex-col md:py-12">
        <Image
          src={"/images/no-Solved-questions.svg"}
          alt="No Solved Questions"
          width={200}
          height={200}
          className="mb-3"
        />

        <p className="text-[18px] md:text-[25px] font-semibold">No Questions</p>

        <p className="text-gray-500 text-[16px]  md:text-[25px] font-medium">
          You don’t have any questions
        </p>
      </div>
    </>
  );
}
