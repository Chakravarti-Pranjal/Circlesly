"use client";
import React, { useState } from "react";

export default function ContactInformation({ showGradient }) {
  // State to store form values
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div
      className={`flex justify-center items-center py-9 px-4 ${
        showGradient ? "bg-gradient-to-t from-white to-purple-100" : ""
      }`}
    >
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-3xl">
        {/* Heading */}
        <h2 className="max-md:text-[25px] md:text-[42px] poppins-semibold text-[#022360]">
          Contact Information
        </h2>
        <p className="text-[#8D8D8D] poppins-regular max-md:text-[18px] md:text-[22px]">
          Fill the form below to contact with us
        </p>

        {/* Form */}
        <form className="mt-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="text-[#8D8D8D] poppins-medium text-[18px]">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border-b border-gray-300 text-gray-700 outline-none py-2"
                placeholder="First Name"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="text-[#8D8D8D] poppins-medium text-[18px]">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border-b border-gray-300 text-gray-700 outline-none py-2"
                placeholder="Last Name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Email */}
            <div>
              <label className="text-[#8D8D8D] poppins-medium text-[18px]">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-300 text-gray-700 outline-none py-2"
                placeholder="Email"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="text-[#8D8D8D] poppins-medium text-[18px]">
                Phone Number
              </label>
              <input
                type="number"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full border-b border-gray-300 text-gray-700 outline-none py-2"
                placeholder="Phone Number"
              />
            </div>
          </div>

          {/* Message Input */}
          <div className="mt-6">
            <label className="text-[#8D8D8D] poppins-medium text-[18px]">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border-b border-gray-300 outline-none text-gray-700 py-2 h-20 resize-none"
              placeholder="Write your message..."
            ></textarea>
          </div>

          {/* Button */}
          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-[#022360] text-white py-3 cursor-pointer rounded-md text-lg poppins-medium hover:bg-[#011A47] transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
