"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";

export default function SubmitQuestions() {
  const [dropdownValue, setDropdownValue] = useState("New");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
      image: "/images/bg.svg",
    },
    {
      id: 2,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
      textarea: true,
    },
    {
      id: 3,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      date: "23-04-2024",
    },
  ]);

  // Function to handle dropdown change
  const handleDropdownChange = async (value) => {
    setDropdownValue(value);
    setIsDropdownOpen(false);

    console.log("Selected Value:", value); // Print to console

    // try {
    //   const response = await axios.get(`/api/questions?sort=${value}`);
    //   console.log("Fetched Data:", response.data);
    //   setQuestions(response.data);
    // } catch (error) {
    //   console.error("Error fetching data:", error);
    // }
  };

  return (
    <div className="md:py-10 py-5">
      {/* Title */}
      <h1 className="text-[20px] md:text-[28px] font-semibold font-inter text-black mb-7 max-md:text-center">
        Submit Questions
      </h1>

      {/* Total Count and Dropdown */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
        <div className="text-center md:text-left">
          <p className="text-gray-500 text-[16px] md:text-[22px] font-inter font-medium">
            Total Submit Question
          </p>
          <p className="text-[18px] md:text-[22px] text-[#00000080] opacity-80 font-inter">
            {questions.length}
          </p>
        </div>

        {/* Dropdown Button */}
        <div className="relative flex justify-center">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-[#022360] flex gap-x-2 justify-center items-center text-white cursor-pointer w-[150px] h-[45px] rounded-md font-inter font-medium"
          >
            <Image
              src="/images/filterIcon.png"
              width={20}
              height={20}
              alt="filterIcon"
            />
            {dropdownValue}
          </button>

          {/* Dropdown Options (Fixed for Centered Display) */}
          {isDropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[150px] z-50 bg-white border border-gray-200 shadow-md rounded-md">
              {["New", "Old"].map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleDropdownChange(option)}
                  className="block w-full text-left px-4 cursor-pointer py-2 hover:bg-gray-200"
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
            className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
          >
            <div className="flex flex-col md:flex-row justify-between">
              <h2 className="text-[16px] md:text-[20px] font-inter font-semibold text-[#022360]">
                {q.id}. {q.title}
              </h2>
              <p className="text-[14px] md:text-[16px] font-inter text-[#00000080] opacity-85">
                Submit Date: {q.date}
              </p>
            </div>
            <p className="text-gray-600 mt-2 poppins-light text-[16px] md:text-[18px]">
              {q.description}
            </p>

            {/* Image (if exists) */}
            {q.image && (
              <div className="mt-3 flex justify-center md:justify-start">
                <Image
                  src={q.image}
                  alt="Question"
                  width={100}
                  height={100}
                  className="rounded-md"
                />
              </div>
            )}

            {/* Textarea (if exists) */}
            {q.textarea && (
              <textarea
                className="w-full mt-3 border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                placeholder="Write your answer..."
              ></textarea>
            )}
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
