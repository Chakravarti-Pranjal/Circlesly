"use client";
import Link from "next/link";
import React from "react";

export default function OurSubscriptionPlans() {
  return (
    <div className="bg-gradient-to-b from-white  to-purple-100 py-16">
      {/* Heading */}
      <div className="text-center pb-10">
        <h1 className="font-extrabold Montserrat text-black text-[35px] md:text-[52px]">
          Our Subscription <span className="text-[#022360]">Plans</span>
        </h1>
      </div>

      {/* Plans Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 px-6">
        {/* Plan 1 */}
        <div className="p-8 rounded-2xl text-white bg-teal-800 shadow-lg flex flex-col justify-between min-h-[500px]">
          <div>
            {/* Price Section */}
            <div className="text-[36px] poppins-medium text-[#FFFFFF] flex items-center">
              $100
              <span className="text-[12px] poppins-regular line-through mt-2 ml-1 text-[rgba(255, 255, 255, 0.6)]">
                $150
              </span>
              <span className="text-[16px] poppins-regular ml-1 text-[#FFFFFF] mt-2">
                /month
              </span>
            </div>
            {/* Plan Title */}
            <h2 className="text-[28px] poppins-semibold mb-3 text-[#FFFFFF] mt-3">
              Pro
            </h2>
            <p className="poppins-regular text-[15px] text-[#FFFFFF]">
              For most businesses that want to otpimize web queries
            </p>
            {/* Features List */}
            <ul className="mt-4 space-y-2  poppins-semibold text-[#FFFFFF] text-[15px]">
              <li>✅ All limited links</li>
              <li>✅ Own analytics platform</li>
              <li>✅ Chat support</li>
              <li>✅ Optimize hashtags</li>
              <li>✅ Unlimited users</li>
            </ul>
          </div>
          {/* CTA Button */}
          <Link href='/payment/order'>
            <button className="mt-6 cursor-pointer poppins-semibold text-[15px] w-full bg-white text-black font-semibold py-2 rounded-full transition hover:bg-gray-200">
            Choose plan
          </button>
          </Link>
        </div>

        {/* Plan 2 (Most Popular) */}
        <div className="p-8 rounded-2xl text-white bg-indigo-900 shadow-lg flex flex-col justify-between min-h-[500px] relative">
          {/* Badge */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-500 text-xs px-3 py-1 rounded-full font-semibold">
            Most Popular
          </div>
          <div>
            {/* Price Section */}
            <div className="text-[36px] poppins-medium text-[#FFFFFF] flex items-center">
              $100
              <span className="text-[12px] poppins-regular line-through mt-2 ml-1 text-[rgba(255, 255, 255, 0.6)]">
                $150
              </span>
              <span className="text-[16px] poppins-regular ml-1 text-[#FFFFFF] mt-2">
                /month
              </span>
            </div>
            {/* Plan Title */}
            <h2 className="text-[28px] poppins-semibold mb-3 text-[#FFFFFF] mt-3">
              Pro
            </h2>
            <p className="poppins-regular text-[15px] text-[#FFFFFF]">
              For most businesses that want to otpimize web queries
            </p>
            {/* Features List */}
            <ul className="mt-4 space-y-2  poppins-semibold text-[#FFFFFF] text-[15px]">
              <li>✅ All limited links</li>
              <li>✅ Own analytics platform</li>
              <li>✅ Chat support</li>
              <li>✅ Optimize hashtags</li>
              <li>✅ Unlimited users</li>
            </ul>
          </div>
          {/* CTA Button */}
          <Link href='/payment/order'>
            <button className="mt-6 w-full bg-white  poppins-semibold text-[15px] cursor-pointer text-black font-semibold py-2 rounded-full transition hover:bg-gray-200">
            Choose plan
          </button>
          </Link>
          
        </div>

        {/* Plan 3 */}
        <div className="p-8 rounded-2xl cursor-pointer text-white bg-green-800 shadow-lg flex flex-col justify-between min-h-[500px]">
          <div>
            {/* Price Section */}
            <div className="text-[36px] poppins-medium text-[#FFFFFF] flex items-center">
              $100
              <span className="text-[12px] poppins-regular line-through mt-2 ml-1 text-[rgba(255, 255, 255, 0.6)]">
                $150
              </span>
              <span className="text-[16px] poppins-regular ml-1 text-[#FFFFFF] mt-2">
                /month
              </span>
            </div>
            {/* Plan Title */}
            <h2 className="text-[28px] poppins-semibold mb-3 text-[#FFFFFF] mt-3">
              Pro
            </h2>
            <p className="poppins-regular text-[15px] text-[#FFFFFF]">
              For most businesses that want to otpimize web queries
            </p>
            {/* Features List */}
            <ul className="mt-4 space-y-2  poppins-semibold text-[#FFFFFF] text-[15px]">
              <li>✅ All limited links</li>
              <li>✅ Own analytics platform</li>
              <li>✅ Chat support</li>
              <li>✅ Optimize hashtags</li>
              <li>✅ Unlimited users</li>
            </ul>
          </div>
          {/* CTA Button */}
          <Link href='/payment/order'>  
            <button className="mt-6 w-full cursor-pointer  poppins-semibold text-[15px] bg-white text-black font-semibold py-2 rounded-full transition hover:bg-gray-200">
            Choose plan
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
