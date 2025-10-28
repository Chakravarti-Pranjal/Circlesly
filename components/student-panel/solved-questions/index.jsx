"use client";
import React, { useState } from "react";
import Image from "next/image";
import { RiCheckDoubleFill } from "react-icons/ri";
import { MdContentCopy } from "react-icons/md";

// Sample Solved Questions with mixed content
const questions = [
  {
    id: 1,
    title: "What is DSA? Explain briefly",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    date: "23-04-2024",
    category: "DSA",
    solved: true,
    teacherReplyImages: [
      "/images/reply.png",
      "/images/reply.png",
      "/images/reply.png"
    ],
    teacherCodeReply: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Web Page</title>
  <style>
    body {
      font-family: Arial, sans-serif;
    }
  </style>
</head>
<body>
  <h1>Hello, DSA!</h1>
</body>
</html>
`
  },
  {
    id: 2,
    title: "What is OOP? Explain with example",
    description: "Another dummy explanation for Object-Oriented Programming.",
    date: "23-04-2024",
    category: "OOP",
    solved: true,
    teacherCodeReply: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OOP Example</title>
</head>
<body>
  <script>
    class Animal {
      constructor(name) {
        this.name = name;
      }
      speak() {
        console.log(this.name + ' makes a sound.');
      }
    }
  </script>
</body>
</html>
`
  },
  {
    id: 3,
    title: "What is DSA? Explain briefly",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    date: "23-04-2024",
    solved: false
  }
];

export default function SolvedQuestions() {
  const [dropdownValue, setDropdownValue] = useState("New");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Filter only solved questions
  const solvedOnly = questions
    .filter((q) => q.solved)
    .map((q) => ({
      ...q,
      teacherReplyImages: q.teacherReplyImages || [],
      teacherCodeReply: q.teacherCodeReply || "",
      category: q.category || "General"
    }));

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="md:py-10 py-5 ">
      <h1 className="text-[20px] md:text-[28px] font-inter font-semibold text-[#000000] text-center md:text-left">
        Solved Questions
      </h1>

      <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-4">
        <div className="text-center md:text-left">
          <p className="text-gray-500 text-[16px] md:text-[22px] font-inter font-medium">
            Total Solved Questions
          </p>
          <p className="text-[18px] md:text-[22px] font-inter text-[#00000080] opacity-80 font-semibold">
            {solvedOnly.length}
          </p>
        </div>
      </div>

      {/* Solved Questions List */}
      <div className="mt-6 space-y-4">
      {solvedOnly.length === 0 ? (
        <div className="flex justify-center items-center flex-col md:py-5">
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
      ) : 
        (
         <> 
        {solvedOnly.map((q) => (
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

            <p className="ml-5 text-gray-600 mt-2 poppins-light text-[14px] md:text-[16px]">
              {q.description}
            </p>

            <p className="mt-3 ml-5 text-[#022360] font-inter text-[14px] md:text-[16px] font-semibold">
              Category: {q.category}
            </p>

            {(q.teacherReplyImages.length > 0 || q.teacherCodeReply) && (
              <div className="mx-5 mt-2 p-4 border border-black/30 rounded-md">
                <p className="text-[#022360] font-inter text-[14px] md:text-[16px] font-semibold">
                  Teacher Reply
                </p>

                {/* Images */}
                {q.teacherReplyImages.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {q.teacherReplyImages.map((img, idx) => (
                      <Image
                        key={idx}
                        src={img}
                        alt={`reply-${idx}`}
                        width={305}
                        height={250}
                      />
                    ))}
                  </div>
                )}

                {/* Code Block */}
                {q.teacherCodeReply && (
                  <div className="relative mt-2 bg-black text-white rounded-md p-4 h-[200px] w-full overflow-y-auto">
                    <MdContentCopy
                      className="absolute top-2 right-3 cursor-pointer"
                      onClick={() => handleCopy(q.teacherCodeReply)}
                    />
                    <pre>{q.teacherCodeReply}</pre>
                  </div>
                )}
              </div>
            )}

            <p className="ml-4 mt-2 flex items-center gap-2 text-[#022360] font-inter text-[14px] md:text-[16px] font-semibold">
              Solved <RiCheckDoubleFill />
            </p>
          </div>
        ))}

        {/* Pagination UI */}
      <div className="flex space-x-2 justify-center py-10 items-center">
        <button className="w-[41px] cursor-pointer h-[38px] border rounded-md bg-blue-900 text-white">1</button>
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">2</button>
        <span className="w-[41px] h-[38px] justify-center flex items-center border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900">...</span>
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">10</button>
        <button className="w-[41px] justify-center h-[38px] border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900 flex items-center">
          <Image src="/images/pagisationArrow.svg" width={20} height={20} alt="Arrow Right" />
        </button>
      </div>
        </>
      )

      }
      </div>

      
    </div>
  );
}
