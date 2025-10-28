"use client";
import React from "react";
import Image from "next/image";
import { useState } from "react";
import ReportModel from "@/components/modal/report-model";
import { TiStar } from "react-icons/ti";

export default function InstructorDetails() {
  const [isModalOpen, setIsModalOpen] = useState(false);
   const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [quesSolved, setQuesSolved] = useState("2k+")
  const [experience, setExperience] = useState("24");

  const handleSubmitReview = () => {
    // Handle review submission logic here
    alert(`Rating submitted: ${rating}`);
  };

  return (
    <>
      <div className="md:py-10 py-5">
        {/* Instructor Details Container */}
        <div className="flex md:items-center max-md:flex-col md:justify-between mb-6">
          <h2 className="text-[28px] font-inter font-semibold text-black mb-5">
            Instructor Details
          </h2>

          {/* Report Button */}
          <button
            onClick={(e) => {
              setIsModalOpen(true);
            }}
            className="bg-[#080059] py-3 cursor-pointer font-inter   text-white px-5  rounded-md text-[14px]"
          >
            Report Instructor
          </button>
        </div>

        <div className=" p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Profile Image */}
          <div className="w-[145px] h-[145px] rounded-full overflow-hidden">
            <Image
              src="/images/InstructorDetails.png"
              alt="Instructor"
              width={145}
              height={145}
              className="object-cover"
            />
          </div>

          {/* Instructor Name & Description */}
          <div className="flex-1">
            <h3 className="text-[24px] font-inter font-semibold">
              Neeraj Singh
            </h3>
            <p className="text-gray-600 text-[14px] poppins-light md:text-[16px] leading-[1.5]">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took Lorem Ipsum is
              simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the
              1500s, when an unknown printer took.
            </p>
          </div>
        </div>

        <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-20">
            <div className="text-xl font-semibold">Currently <br /> working with</div>
            <div>
              <Image src="/images/company.png" alt="logo" width={600} height={100} />
            </div>
        </div>

        <div className="p-6">
            <div className="text-2xl font-semibold">More about me:</div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-20 mt-5 ml-20">
              <div className="flex flex-col items-center">
                <Image src="/images/experience.png" alt="logo" width={100} height={100} />
                <p className="text-[#022360] font-semibold text-4xl mt-2">{experience}</p>
                <p className="text-[#022360] text-lg">Years of Experience</p>
             </div>
            <div>
              <div className="flex flex-col items-center">
                <Image src="/images/ques-solved.png" alt="logo" width={100} height={100} />
                <p className="text-[#022360] font-semibold text-4xl mt-2">{quesSolved}</p>
                <p className="text-[#022360] text-lg">Question Solved</p>
             </div>
            </div>
            </div>
        </div>

        <div className="p-6 mt-4">
            <h2 className="text-2xl font-semibold">How was your experience?</h2>
            <div className="flex gap-1 mt-3 items-center">
              {[1,2,3,4,5].map((star)=>(
                <button key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                className={`text-5xl transition-colors ${
                  star <= (hoveredStar || rating) ? 'text-yellow-400' : 'text-gray-300'
                }`
          }>
                  <TiStar />
                </button>
              ))} 
               <p className="text-2xl ml-3 text-[#00000066]">({rating})</p>
            </div>

            <button
            onClick={handleSubmitReview}
            className="bg-[#080059] mt-8 py-3 cursor-pointer font-inter   text-white px-5  rounded-md text-[14px]"
          >
            Submit review
          </button>
        </div>
      </div>

      {/* Report Modal */}
      {isModalOpen && <ReportModel setIsModalOpen={setIsModalOpen} />}
    </>
  );
}
