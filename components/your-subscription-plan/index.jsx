"use client";
import { useState } from "react";
import OurSubscriptionPlans from "../ui/home/our-subscription-plans";

export default function YourSubscriptionPlan() {
  const [isEnabled, setIsEnabled] = useState(true);

  return (
    <>
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 max-md:pt-25 md:pt-40">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-10 text-left">
          Your Subscription Plan
        </h2>

        <div className="bg-white shadow-xl rounded-2xl border border-gray-300 p-6 ">
          {/* Subscription Card */}
          <div className="p-4 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-indigo-900 mb-6">
              Plan Name: <span className="font-bold">Basic</span>
            </h3>

            {/* Date Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700">
                  From
                </label>
                <input
                  type="text"
                  readOnly
                  value="12 Feb 2024"
                  className="w-full p-3 border border-gray-300 outline-none rounded-md bg-gray-100 text-gray-600"
                />
              </div>
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700">
                  To
                </label>
                <input
                  type="text"
                  value="12 Feb 2025"
                  readOnly
                  className="w-full p-3 border border-gray-300 outline-none rounded-md bg-gray-100 text-gray-600"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-semibold">Your payment method</h4>
                <p className="text-gray-600 text-sm">
                  Payment Card{" "}
                  <span className="text-gray-500">
                    (e.g., master card, visa card)
                  </span>
                </p>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => setIsEnabled(!isEnabled)}
                className={`relative w-12 h-6 flex items-center cursor-pointer bg-gray-300 rounded-full p-1 transition ${
                  isEnabled ? "bg-indigo-900" : "bg-gray-300"
                }`}
              >
                <div
                  className={`h-5 w-5 bg-white rounded-full shadow-md transform transition ${
                    isEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Plans Section */}
      <div className=" max-md:px-4 ">
        <OurSubscriptionPlans />
      </div>
    </>
  );
}
