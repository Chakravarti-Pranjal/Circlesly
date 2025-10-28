"use client";
import { useState } from "react";

export default function YourOrder() {
  const [discountCode, setDiscountCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(discountCode);
  };

  return (
    <div className="flex justify-center items-center min-h-screen max-md:p-4 bg-gray-100">
      <div className="max-w-xl w-full bg-white shadow-xl rounded-xl p-6">
        {/* Order Details */}
        <h2 className="text-xl font-semibold mb-4">Your Order</h2>
        <div className="flex items-center gap-4 mb-4 w-full">
          <div className="w-30 h-25 bg-gray-300 rounded-md"></div>
          <div className="flex justify-between w-full">
            <p className="text-md font-semibold">Basic Plan</p>
            <p className="text-indigo-900 font-bold">$100</p>
          </div>
        </div>

        {/* Discount Code Section */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-md font-semibold mb-2">Discount Code</h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter Discount Code"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md bg-gray-100 outline-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-indigo-900 cursor-pointer text-white px-4 py-2 rounded-md"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Price Summary */}
        <div className="border-t border-gray-200 mt-4 pt-4 text-sm">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span className="font-bold text-indigo-900">$100</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Discount</span>
            <span className="font-bold text-indigo-900">$100</span>
          </div>
          <div className="flex justify-between font-semibold text-lg mt-2">
            <span className="text-indigo-900">Grand Total</span>
            <span className="text-indigo-900">$100</span>
          </div>
        </div>

        {/* Payment Button */}
        <button className="w-full cursor-pointer bg-indigo-900 text-white font-semibold py-3 mt-6 rounded-md">
          Continue to Payment
        </button>
      </div>
    </div>
  );
}
