"use client";
import { useState } from "react";
import SolveQuestions from "@/components/ui/solve-questions";

export default function QuestionReceived() {
  const [show, setShow] = useState(false);
  const [question, setQuestion] = useState(null);
  const [index, setIndex] = useState(null);

  const handleShow = (index, question) => {
    setShow((prev) => !prev);
    setQuestion(question);
    setIndex(index);
  };

  const questions = [
    {
      id: 1,
      title: "What is DSA? Explain briefly",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took",
      category: "DSA",
      date: "23-04-2024",
      hasEditor: false,
      image: "/images/bg.svg",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl md:text-[28px] font-semibold font-inter py-6 md:py-9 text-center md:text-left">
        Received Questions
      </h2>

      <p className="text-gray-700 font-medium text-lg md:text-[22px] text-center md:text-left">
        Total Submit Question
      </p>
      <p className="text-gray-500 text-lg md:text-[22px] mb-4 text-center md:text-left">
        10
      </p>

      {questions.map((question, index) => (
        <div
          key={question.id}
          className="bg-white shadow-md rounded-lg p-4 mb-4"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <h3 className="font-semibold text-lg md:text-[20px] font-inter">
              {index + 1}. {question.title}
            </h3>
            <span className="text-sm md:text-[16px] font-inter text-gray-500">
              {question.hasEditor ? "Submit Date:" : "Receive Date:"}{" "}
              {question.date}
            </span>
          </div>

          <p className="text-gray-600 text-sm md:text-[18px] mt-2">
            {question.description}
          </p>

          <p className="mt-2 text-sm">
            <span className="font-semibold font-inter text-[#022360]">
              Category:
            </span>{" "}
            <span className="font-semibold font-inter text-[#022360]">
              {question.category}
            </span>
          </p>

          <div className="mt-3 flex justify-center md:justify-end">
            <button
              onClick={() => handleShow(index, question)}
              className="bg-indigo-900 cursor-pointer text-white px-6 py-2 rounded-md shadow-md hover:bg-indigo-800 w-full md:w-auto"
            >
              Solve Now
            </button>
          </div>
        </div>
      ))}

      {show && (
        <div>
          <SolveQuestions question={question} index={index} />
        </div>
      )}
    </div>
  );
}
