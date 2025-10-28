"use client";
import Image from "next/image";
import { useState } from "react";
import ReportedStudentsModel from "@/components/modal/reported-students-model";

export default function InstructorReports() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reports = [
    {
      id: 1,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 2,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 3,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 4,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 5,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 6,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
    {
      id: 7,
      name: "Neeraj Singh",
      description:
        "Lorem ipsum, placeholder or dummy text used in typesetting and graphic design for previewing layouts. It features scrambled Latin text, which emphasizes the design over content of the layout.",
      date: "06-07-2025",
    },
  ];

  return (
    <div>
      <h2 className="text-[32px] font-semibold font-inter py-8">
        Reported Instructors
      </h2>

      {/* Header Section */}
      <div className="hidden md:flex bg-gray-200 p-3 mb-5 text-gray-600 font-medium">
        <div className="w-1/12"></div>
        <div className="w-2/12">Instructor Name</div>
        <div className="w-5/12">Description</div>
        <div className="w-2/12 text-center">Date</div>
        <div className="w-2/12 text-center">Action</div>
      </div>

      {/* Reported Student List */}
      {reports.map((report, index) => (
        <div
          key={report.id}
          className="border rounded-lg p-4 shadow-sm mt-3 flex flex-col md:flex-row items-start md:items-center bg-white"
        >
          {/* Index Number */}
          <div className="w-full md:w-1/12 text-gray-700 font-semibold md:text-center">
            {index + 1}.
          </div>

          {/* Student Name */}
          <div className="w-full md:w-2/12 font-semibold">{report.name}</div>

          {/* Description */}
          <div className="w-full md:w-5/12 text-gray-600 text-sm mt-2 md:mt-0">
            {report.description}
          </div>

          {/* Date */}
          <div className="w-full md:w-2/12 text-center text-gray-500 text-sm mt-2 md:mt-0">
            {report.date}
          </div>

          {/* Report Button */}
          <div className="w-full md:w-2/12 text-center mt-3 md:mt-0">
            <button
              type="button"
              onClick={(e) => {
                setIsModalOpen(true);
              }}
              className="bg-indigo-900 text-white px-6 py-2 rounded-md shadow-md hover:bg-indigo-800"
            >
              Report
            </button>
          </div>
        </div>
      ))}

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

      {/* Modal */}
      {isModalOpen && <ReportedStudentsModel setIsModalOpen={setIsModalOpen} />}
    </div>
  );
}
