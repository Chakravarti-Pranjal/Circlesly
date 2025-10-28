"use client";
import React, { useEffect } from "react";

export default function ReportModel({ setIsModalOpen }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <div>
      <div className="fixed inset-0 flex items-center justify-center bg-black/70 ">
        <div className="bg-white p-6 rounded-lg shadow-lg w-[90%]  md:w-[650px] z-[130] md:[450px]">
          {/* Modal Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[18px] font-semibold">
              Are you sure you want to report <br /> Neeraj Singh?
            </h3>
            <button
              onClick={() => setIsModalOpen(false)}
              className="text-gray-500 cursor-pointer text-xl"
            >
              ✖
            </button>
          </div>

          {/* Input Fields */}
          <input
            type="text"
            placeholder="Enter Teacher Name"
            className="w-full border rounded-md p-2 text-sm mb-3 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
          <textarea
            placeholder="Enter the description"
            className="w-full border rounded-md p-2 text-sm h-40 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />

          {/* Buttons */}
          <div className="flex justify-end mt-4 gap-3">
            <button
              onClick={() => setIsModalOpen(false)}
              className="border px-4 py-2 rounded-md cursor-pointer text-sm text-gray-600"
            >
              No
            </button>
            <button className="bg-red-500 cursor-pointer text-white px-4 py-2 rounded-md text-sm">
              Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
