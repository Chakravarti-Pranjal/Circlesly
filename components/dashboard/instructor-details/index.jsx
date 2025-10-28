"use client";
import React from "react";
import Image from "next/image";
import { FaEdit } from "react-icons/fa";
import { useState } from "react";
import StudentDetails from "@/components/modal/student-details";

export default function InstructorDetails() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <div className=" flex md:justify-between md:items-center max-md:flex-col">
        <h2 className="md:text-[32px] text-[25px] font-inter font-semibold md:py-9 max-md:mb-5">
          Instructor Details 
        </h2>

        {/* Report Student Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-900 max-md:mb-5 cursor-pointer text-white px-4 py-3 rounded-md shadow-md hover:bg-indigo-800"
        >
          Report instructor
        </button>
      </div>

      {/* Profile Section */}
      <div className="flex  items-center max-md:justify-center max-md:flex-col gap-4 bg-white p-4 rounded-lg shadow-md relative">
        {/* Profile Image */}
        <div className="relative cursor-pointer">
          <Image
            src="/images/InstructorDetails.png"
            alt="Profile"
            width={150}
            height={150}
            className="rounded-full object-cover"
          />
          <div className="absolute inset-0 z-[1] flex items-center justify-center bg-black opacity-60 rounded-full">
            <Image
              src="/images/camera.png"
              alt="camera"
              width={38}
              height={38}
            />
          </div>
        </div>

        {/* Student Info */}
        <div className="flex-1">
          <h3 className="font-bold text-lg">Neeraj Singh</h3>
          <p className="text-gray-600 text-[16px] leading-[25px] poppins-light mt-1">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took Lorem Ipsum is
            simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s, when an unknown printer took
          </p>
        </div>

        {/* Edit Button */}
        <button className="absolute cursor-pointer top-4 right-4 flex items-center gap-1 text-gray-600 bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300 text-sm">
          <FaEdit />
          Edit
        </button>
      </div>

      {/* Student Details Section */}

      <div className="flex md:justify-between md:items-center max-md:flex-col pt-10">
        <div className="flex flex-col">
          <h4 className="font-medium font-inter max-md:text-[20px] md:text-[26px]">
            Total questions asked by student
          </h4>
          <p className="text-gray-600 md:text-[26px] max-md:text-[20px] max-md:mb-5 font-inter">
            10
          </p>
        </div>

        <button className="flex cursor-pointer max-md:justify-center py-3 max-md:text-[18px]  items-center gap-1 max-md:bg-blue-500 max-md:text-white md:text-gray-600 md:bg-gray-200 px-3 md:py-1 rounded-md hover:bg-gray-300 text-sm">
          <FaEdit />
          Edit
        </button>
      </div>

      <div className="mt-6 space-y-7">
        <div>
          <h4 className="font-medium font-inter max-md:text-[20px] md:text-[26px]">
            Previous Company worked at:
          </h4>
          <p className="text-gray-600 md:text-[26px] max-md:text-[20px] max-md:mb-5 font-inter">
            Fiverr
          </p>
        </div>

        <div>
          <h4 className="font-medium font-inter max-md:text-[20px] md:text-[26px]">
            Experience:
          </h4>
          <p className="text-gray-600 md:text-[26px] max-md:text-[20px] max-md:mb-5 font-inter">
            10 year+
          </p>
        </div>

        <div>
          <h4 className="font-medium font-inter max-md:text-[20px] md:text-[26px]">
            Ratings:
          </h4>
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</span>
            <span className="text-gray-600 md:text-[26px] max-md:text-[20px] max-md:mb-5 font-inter">
              (4.5)
            </span>
          </div>
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && <StudentDetails setIsModalOpen={setIsModalOpen} />}
    </div>
  );
}
