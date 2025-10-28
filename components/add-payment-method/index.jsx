"use client";
import { useState } from "react";
import Image from "next/image";

export default function PaymentMethod() {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [value, setValue] = useState({
    cardNumber: "",
    cardHolder: "",
    expirationDate: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex justify-center items-center max-md:p-4 min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl">
        <h2 className="max-md:tex-[30px] md:text-[32px] font-semibold md:mb-8 max-md:mb-5">
          Add a payment method
        </h2>

        {/* Payment Card Option */}
        <div className="space-y-4">
          <div
            className={`flex items-center space-x-2 cursor-pointer ${
              selectedMethod === "card" ? "text-indigo-900 font-medium" : ""
            }`}
            onClick={() => setSelectedMethod("card")}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="hidden"
              checked={selectedMethod === "card"}
              readOnly
            />
            <div
              className={`w-5 h-5 rounded-full border-2 mb-4 flex items-center justify-center border-gray-400`}
            >
              {selectedMethod === "card" && (
                <div className="w-3.5 h-3.5 bg-indigo-900 rounded-full"></div>
              )}
            </div>
            <label className="block mb-4 text-[18px]">
              Payment Card
              <span className="text-gray-500 text-sm">
                (e.g., MasterCard, Visa)
              </span>
            </label>
          </div>

          {/* Card Details Input Fields */}
          {selectedMethod === "card" && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Enter Card Number"
                className="w-full p-3 border-[#ccc] border outline-none rounded-md"
              />
              <input
                type="text"
                placeholder="Name on Card"
                className="w-full p-3 border-[#ccc] border outline-none rounded-md"
              />
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Expiration Date (mm/yyyy)"
                  className="w-full p-3 border-[#ccc] border outline-none rounded-md"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="w-full p-3 border-[#ccc] border outline-none rounded-md"
                />
              </div>
            </div>
          )}

          {/* PayPal Option */}
          <div
            className={`flex items-center space-x-2 mb-5 border border-[#ccc] p-3 rounded-md cursor-pointer ${
              selectedMethod === "paypal" ? "text-indigo-900 font-medium" : ""
            }`}
            onClick={() => setSelectedMethod("paypal")}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="hidden"
              checked={selectedMethod === "paypal"}
              readOnly
            />
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center border-gray-400 `}
            >
              {selectedMethod === "paypal" && (
                <div className="w-3 h-3 bg-indigo-900 rounded-full"></div>
              )}
            </div>
            <label className="text-[18px]">PayPal</label>
          </div>

          {/* Master Card Option */}
          <div
            className={`flex items-center space-x-2 mb-5 border border-[#ccc] p-3 rounded-md cursor-pointer ${
              selectedMethod === "mastercard"
                ? "text-indigo-900 font-medium"
                : ""
            }`}
            onClick={() => setSelectedMethod("mastercard")}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="hidden"
              checked={selectedMethod === "mastercard"}
              readOnly
            />
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center border-gray-400`}
            >
              {selectedMethod === "mastercard" && (
                <div className="w-3 h-3 bg-indigo-900 rounded-full "></div>
              )}
            </div>
            <label className="text-[18px]">Master Card</label>
          </div>

          {/* UPI Option */}
          <div
            className={`flex items-center space-x-2 mb-5 border border-[#ccc] p-3 rounded-md cursor-pointer ${
              selectedMethod === "upi" ? "text-indigo-900 font-medium" : ""
            }`}
            onClick={() => setSelectedMethod("upi")}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="hidden"
              checked={selectedMethod === "upi"}
              readOnly
            />
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center border-gray-400`}
            >
              {selectedMethod === "upi" && (
                <div className="w-3 h-3 bg-indigo-900 rounded-full"></div>
              )}
            </div>
            <label className="flex items-center">
              <span className="mr-2 text-[18px]">UPI</span>
              <Image src="/images/upi.svg" alt="UPI" width={50} height={10} />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
