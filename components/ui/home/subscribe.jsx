"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function Subscribe() {
  // State to store email input
  const [email, setEmail] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed Email:", email);
  };

  return (
    <div className="bg-white pb-9 px-6 md:px-16 bg-gradient-to-t from-white to-[#022360]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1  md:grid-cols-2 items-center gap-x-10">
        {/* Left Side - Text & Input */}
        <div>
          <p className="text-[22px] text-[#022360] poppins-regular">
            Newsletter
          </p>
          <h2 className="text-[36px] md:text-[52px] font-extrabold Montserrat text-black leading-[50px]">
            Subscribe to our <span className="text-[#022360]">newsletter</span>
          </h2>

          {/* Input & Button */}
          <form className="mt-6 flex" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              placeholder="Enter Your Email"
              className="border border-gray-300 px-4 py-3 w-full md:w-2/3 rounded-l-md outline-none"
            />
            <button
              type="submit"
              className="bg-[#022360] cursor-pointer text-white px-6 py-3 rounded-r-md hover:bg-[#011A47] transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center items-center">
          <Image
            src="/images/newsletter.svg"
            alt="Man with Laptop"
            width={660}
            height={660}
            className="rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
