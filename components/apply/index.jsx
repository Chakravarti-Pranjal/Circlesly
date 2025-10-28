"use client";
import { useState } from "react";
import { FaFileAlt, FaTrash } from "react-icons/fa";
import { IoCloudUpload } from "react-icons/io5";
import SuccessModel from "@/components/modal/success-model";

export default function ApplyForm() {
  const [file, setFile] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    previousCompany: "",
    experience: "",
    location: "",
    phone: "",
    about: "",
  });

  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    setFile(uploadedFile);
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
    if (file) {
      console.log(
        "Uploaded File:",
        file.name,
        (file.size / 1024).toFixed(2) + " KB"
      );
      setIsSubmitted(true);
    }
  };

  return (
    <div className="flex justify-center items-center  py-5">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6 border border-gray-200">
        <h2 className="text-lg font-semibold font-inter text-[22px] mb-4">
          Applying for Senior UI UX Designer
        </h2>

        {/* Input Fields */}
        <div className="grid grid-cols-2 mb-3 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            className="w-full p-3 rounded-sm outline-none bg-gray-200"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            className="w-full p-3 rounded-sm outline-none bg-gray-200"
            value={formData.lastName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="previousCompany"
            placeholder="Previous company"
            className="w-full p-3 rounded-sm outline-none bg-gray-200"
            value={formData.previousCompany}
            onChange={handleChange}
          />
          <input
            type="text"
            name="experience"
            placeholder="Total experience"
            className="w-full p-3 rounded-sm outline-none bg-gray-200"
            value={formData.experience}
            onChange={handleChange}
          />
        </div>

        <input
          type="text"
          name="location"
          placeholder="Your Location"
          className="w-full p-3 rounded-sm mb-3 outline-none bg-gray-200"
          value={formData.location}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Your phone number"
          className="w-full p-3 rounded-sm mb-3 outline-none bg-gray-200"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          name="about"
          placeholder="Tell about yourself"
          className="w-full p-3 rounded-sm mb-3 h-[80px] outline-none resize-none bg-gray-200"
          value={formData.about}
          onChange={handleChange}
        />

        {/* File Upload Section */}
        <label className="block poppins-medium mb-2 text-[18px]">
          Upload your resume
        </label>
        <div className="border border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            className="hidden"
            id="fileInput"
            onChange={handleFileChange}
          />
          <label htmlFor="fileInput" className="cursor-pointer text-gray-600">
            <div className="flex flex-col items-center">
              <IoCloudUpload className="text-[35px]" />
              <p className="text-gray-500">Upload a file</p>
              <p className="text-sm text-gray-400">Drag & Drop files here</p>
            </div>
          </label>
        </div>

        {file && (
          <div className="flex items-center justify-between bg-gray-100 p-2 rounded-md mt-3">
            <span className="text-gray-700 cursor-pointer flex items-center gap-2">
              <FaFileAlt /> {file.name}
            </span>
            <div className="flex items-center gap-x-5">
              <span className="text-sm">
                {(file.size / 1024).toFixed(2)} KB
              </span>
              <button onClick={removeFile} className="cursor-pointer">
                <FaTrash className="text-[20px] text-gray-500" />
              </button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-900 cursor-pointer text-white font-semibold py-3 mt-4 rounded-md hover:bg-indigo-950"
        >
          Apply now
        </button>
      </div>
      {isSubmitted && (
        <div>
          <SuccessModel setIsSubmitted={setIsSubmitted} />
        </div>
      )}
    </div>
  );
}
