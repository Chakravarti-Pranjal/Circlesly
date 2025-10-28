"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function UnsolvedQuestions() {
  const [dropdownValue, setDropdownValue] = useState("New");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Sample Unsolved Questions
  const questions = [
    {
      id: 1,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
    },
    {
      id: 2,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
    },
    {
      id: 3,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
    },
  ];

  return (
    <div className="md:py-10 py-5">
      {/* Title */}
      <h1 className="text-[20px] md:text-[28px] font-inter font-semibold text-[#000000] text-center md:text-left">
        Unsolved Questions
      </h1>

      {/* Total Count and Dropdown */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-4">
        <div className="text-center md:text-left">
          <p className="text-gray-500 text-[16px] md:text-[22px] font-inter font-medium">
            Total Submit Questions
          </p>
          <p className="text-[18px] md:text-[22px] font-inter text-[#00000080] opacity-80 font-semibold">
            {questions.length}
          </p>
        </div>

        {/* Dropdown Button */}
        <div className="relative flex justify-center mt-3 md:mt-0">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-[#022360] flex gap-x-2 justify-center items-center text-white cursor-pointer w-[150px] h-[45px] rounded-md font-medium"
          >
            <Image
              src="/images/filterIcon.png"
              width={20}
              height={20}
              alt="Filter Icon"
            />
            {dropdownValue}
          </button>

          {/* Dropdown Options (Fixed for Mobile) */}
          {isDropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[150px] z-50 bg-white border border-gray-200 shadow-md rounded-md">
              {["New", "Old"].map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDropdownValue(option);
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 cursor-pointer hover:bg-gray-100"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Questions List */}
      <div className="mt-6 space-y-4">
        {questions.map((q) => (
          <div
            key={q.id}
            className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:border-[#022360] transition text-center md:text-left"
          >
            <div className="flex flex-col md:flex-row md:justify-between">
              <h2 className="text-[16px] md:text-[20px] font-inter font-semibold text-[#022360]">
                {q.id}. {q.title}
              </h2>
              <p className="text-[14px] md:text-[16px] text-[#00000080] opacity-85">
                Date: {q.date}
              </p>
            </div>

            <p className="text-gray-600 mt-2 poppins-light text-[14px] md:text-[16px]">
              {q.description}
            </p>

            {/* Unsolved Badge */}
            <p className="mt-3 text-[#E63946] font-inter text-[14px] md:text-[16px] ">
              Coming soon
            </p>
          </div>
        ))}
      </div>
      <div className="flex space-x-2 justify-center py-10 items-center">
        {/* Page 1 */}
        <button className="w-[41px] cursor-pointer h-[38px] border rounded-md bg-blue-900 text-white">
          1
        </button>

        {/* Page 2 */}
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">
          2
        </button>

        {/* Ellipsis */}
        <span className="w-[41px] h-[38px] justify-center flex items-center border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900">
          ...
        </span>

        {/* Last Page */}
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">
          10
        </button>

        {/* Next Button */}
        <button className="w-[41px] justify-center h-[38px] border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900 flex items-center">
          <Image
            src="/images/pagisationArrow.svg"
            width={20}
            height={20}
            alt="Arrow Right"
          />
        </button>
      </div>
    </div>
  );
}
